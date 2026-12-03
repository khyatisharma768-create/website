import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const sendEnquiry = (payload) => axios.post(`${API}/enquiries`, payload).then((r) => r.data);
export const subscribeNewsletter = (email) => axios.post(`${API}/newsletter`, { email }).then((r) => r.data);
