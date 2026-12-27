import axios from "axios";

const BASE = process.env.REACT_APP_BACKEND_URL;

// Form endpoints. In Shopify these map to native forms (customer / contact) — see docs.
export const postForm = async (path, body) => {
  if (!BASE) throw new Error("Form service is not configured.");
  const res = await axios.post(`${BASE}/api/${path}`, body);
  return res?.data ?? {};
};

export const errorMessage = (e) => e?.response?.data?.detail?.[0]?.msg || e?.response?.data?.detail || e?.message || "Something went wrong.";
