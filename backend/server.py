from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import httpx

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "Weaves of Jaipur")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL")

logger = logging.getLogger(__name__)


class EnquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    kind: str = "contact"  # contact | quote
    product: Optional[str] = ""
    message: str


class Enquiry(EnquiryCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class NewsletterCreate(BaseModel):
    email: EmailStr


async def notify_owner(enquiry: Enquiry):
    if not (EMAIL_KEY and OWNER_EMAIL):
        return
    subject = f"New {'Quote Request' if enquiry.kind == 'quote' else 'Enquiry'} — {enquiry.name}"
    rows = "".join([
        f'<tr><td style="padding:8px 16px;color:#5A3D2B;font-size:13px;border-bottom:1px solid #E8DCCB;">{k}</td>'
        f'<td style="padding:8px 16px;color:#1F1F1F;font-size:13px;border-bottom:1px solid #E8DCCB;">{v}</td></tr>'
        for k, v in [("Name", enquiry.name), ("Email", enquiry.email), ("Phone", enquiry.phone or "—"),
                     ("Type", "Quote Request" if enquiry.kind == "quote" else "Contact"),
                     ("Product", enquiry.product or "—"), ("Message", enquiry.message)]
    ])
    html = (
        '<div style="background:#F8F5F1;padding:32px;font-family:Georgia,serif;">'
        '<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #E8DCCB;">'
        '<div style="background:#1F1F1F;padding:24px 32px;"><span style="color:#C89B3C;font-size:18px;letter-spacing:4px;">WEAVES OF JAIPUR</span></div>'
        f'<div style="padding:24px 32px;"><h2 style="color:#1F1F1F;font-size:20px;margin:0 0 16px;">{subject}</h2>'
        f'<table style="width:100%;border-collapse:collapse;">{rows}</table></div>'
        '<div style="padding:16px 32px;color:#5A3D2B;font-size:12px;border-top:1px solid #E8DCCB;">Sent from weavesofjaipur.com enquiry form</div>'
        '</div></div>'
    )
    payload = {"to": [OWNER_EMAIL], "subject": subject, "html": html,
               "from_name": EMAIL_FROM_NAME, "contact_email": enquiry.email}
    try:
        async with httpx.AsyncClient(timeout=30) as client_http:
            resp = await client_http.post(f"{EMAIL_BASE_URL}/api/v1/email/send",
                                          headers={"X-Email-Key": EMAIL_KEY}, json=payload)
        if resp.status_code >= 400:
            logger.error(f"Email send failed: {resp.status_code} {resp.text}")
    except Exception as e:
        logger.error(f"Email send error: {e}")


@api_router.get("/")
async def root():
    return {"message": "Weaves of Jaipur API"}


@api_router.get("/health")
async def health():
    return {"status": "ok"}


@api_router.post("/enquiries", response_model=Enquiry)
async def create_enquiry(input: EnquiryCreate):
    enquiry = Enquiry(**input.model_dump())
    await db.enquiries.insert_one(enquiry.model_dump())
    await notify_owner(enquiry)
    return enquiry


@api_router.get("/enquiries", response_model=List[Enquiry])
async def list_enquiries():
    return await db.enquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)


@api_router.post("/newsletter")
async def subscribe(input: NewsletterCreate):
    await db.newsletter.update_one({"email": input.email},
                                   {"$set": {"email": input.email,
                                             "subscribed_at": datetime.now(timezone.utc).isoformat()}},
                                   upsert=True)
    return {"status": "subscribed", "email": input.email}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
