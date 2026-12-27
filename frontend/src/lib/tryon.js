// VIRTUAL TRY-ON INTEGRATION POINT — NOT CONNECTED.
// To connect a provider: set REACT_APP_TRYON_ENDPOINT to a backend route that accepts
// multipart { photo, productHandle, size } and returns { imageUrl }. Never call a provider key from the browser.
const ENDPOINT = process.env.REACT_APP_TRYON_ENDPOINT;

export class TryOnNotConnected extends Error {
  constructor() {
    super("No virtual try-on provider is connected yet.");
    this.name = "TryOnNotConnected";
  }
}

export const tryOnConnected = Boolean(ENDPOINT);

export async function generateTryOn({ photo, productHandle, size }) {
  if (!ENDPOINT) throw new TryOnNotConnected();
  const fd = new FormData();
  fd.append("photo", photo);
  fd.append("productHandle", productHandle);
  fd.append("size", size);
  const res = await fetch(ENDPOINT, { method: "POST", body: fd });
  if (!res.ok) throw new Error(`Try-on service error (${res.status})`);
  return res.json();
}
