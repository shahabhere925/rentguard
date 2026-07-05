import axios from "axios";

const BASE = "https://rentguard.kesug.com/api";

export const process_login = async (data) => {
    const response = await axios.post(`${BASE}/login.php`, data);
    return response.data;
};
export const process_register = async (data) => {
    const response = await axios.post(`${BASE}/register.php`, data);
    return response.data;
};
export const process_announcement = async (data) => {
    const response = await axios.post(`${BASE}/announcement.php`, data);
    return response.data;
};
export const process_user = async (data) => {
    const response = await axios.post(`${BASE}/users.php`, data);
    return response.data;
};
export const get_users = async () => {
    const response = await axios.get(`${BASE}/get_users.php`);
    return response.data;
};
export const get_agreements = async () => {
    const response = await axios.get(`${BASE}/get_agreements.php`);
    return response.data;
};
export const get_announcements = async () => {
    const response = await axios.get(`${BASE}/get_announcements.php`);
    return response.data;
};
export const update_user = async (data) => {
    const response = await axios.post(`${BASE}/update_user.php`, data);
    return response.data;
};
export const update_property = async (data) => {
    const response = await axios.post(`${BASE}/update_property.php`, data);
    return response.data;
};
export const get_properties = async () => {
    const response = await axios.get(`${BASE}/get_properties.php`);
    return response.data;
};
export const process_property = async (data) => {
    const response = await axios.post(`${BASE}/property.php`, data);
    return response.data;
};
export const delete_user = async (id) => {
    const response = await axios.post(`${BASE}/delete_user.php`, { id });
    return response.data;
};
export const delete_property = async (id) => {
    const response = await axios.post(`${BASE}/delete_property.php`, { id });
    return response.data;
};
export const delete_announcement = async (id) => {
    const response = await axios.post(`${BASE}/delete_announcement.php`, { id });
    return response.data;
};
export const get_complaints = async () => {
    const response = await axios.get(`${BASE}/get_complaints.php`);
    return response.data;
};
export const update_complaint = async (data) => {
    const response = await axios.post(`${BASE}/update_complaint.php`, data);
    return response.data;
};
export const delete_complaint = async (id) => {
    const response = await axios.post(`${BASE}/delete_complaint.php`, { id });
    return response.data;
};
export const update_announcement = async (data) => {
    const response = await axios.post(`${BASE}/update_announcement.php`, data);
    return response.data;
};
export const process_agreement = async (data) => {
    const response = await axios.post(`${BASE}/process_agreement.php`, data);
    return response.data;
};
export const update_agreement = async (data) => {
    const response = await axios.post(`${BASE}/update_agreement.php`, data);
    return response.data;
};
export const delete_agreement = async (id) => {
    const response = await axios.post(`${BASE}/delete_agreement.php`, { id });
    return response.data;
};
export const toggle_block_user = async (data) => {
    const response = await axios.post(`${BASE}/update_user.php`, data);
    return response.data;
};
export const update_property_status = async (data) => {
    const response = await axios.post(`${BASE}/update_property.php`, data);
    return response.data;
};
export const save_contact = async (data) => {
    const response = await axios.post(`${BASE}/save_contact.php`, data);
    return response.data;
};
export const get_profile = async (id) => {
    const response = await axios.post(`${BASE}/get_profile.php`, { id });
    return response.data;
};
export const update_profile = async (data) => {
    const response = await axios.post(`${BASE}/update_profile.php`, data);
    return response.data;
};