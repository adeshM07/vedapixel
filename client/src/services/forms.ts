import { FORM_ENDPOINTS } from "../config/site";
import type { CareerValues, ContactValues } from "../types/forms";

function toFormData(fields: Record<string, string>) {
  const body = new FormData();
  Object.entries(fields).forEach(([key, value]) => body.append(key, value));
  return body;
}

function readAsBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(",")[1]); // base64 part only
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function post(url: string, fields: Record<string, string>) {
  const response = await fetch(url, { method: "POST", body: toFormData(fields) });
  // A readable response means a failed request (HTTP 4xx/5xx) can be reported as a failure.
  if (!response.ok) throw new Error(`Form request failed (HTTP ${response.status})`);
}

/**
 * Home-page contact form. Sent with mode "no-cors", so the reply is opaque: only a
 * network failure can be detected here, not a server-side one.
 */
export async function submitHomeContact({ name, company, email, contact, idea }: ContactValues) {
  await fetch(FORM_ENDPOINTS.contact, {
    method: "POST",
    mode: "no-cors",
    body: toFormData({ name, company, email, contact, idea }),
  });
}

/** "Collaborate" form on /contactus. */
export function submitCollaborate({ name, company, email, contact, idea }: ContactValues) {
  return post(FORM_ENDPOINTS.contact, {
    formType: "collaborate",
    name,
    company,
    email,
    contact,
    idea,
  });
}

/** Career form on /contactus (the resume is sent base64-encoded, as before). */
export async function submitCareer({ name, email, contact, message, resume }: CareerValues) {
  // Validation has already required a file.
  const file = resume!;
  const fileBase64 = await readAsBase64(file);
  return post(FORM_ENDPOINTS.career, {
    name,
    email,
    contact,
    message,
    resume: fileBase64,
    resumeName: file.name,
    resumeType: file.type,
  });
}
