// Pure validation helpers shared by the contact, collaborate and career forms.
// Each returns the labels of the missing fields (empty array = valid), in display order.

// The phone input always starts with the country code ("+91"), so a real number is longer than 3 chars.
const hasPhoneNumber = (contact) => contact.length > 3;
const isBlank = (value) => !value.trim();

export function missingContactFields({ name, email, contact, idea }) {
  const missing = [];
  if (isBlank(name)) missing.push("Name");
  if (isBlank(email)) missing.push("Email");
  if (!hasPhoneNumber(contact)) missing.push("Contact Number");
  if (isBlank(idea)) missing.push("Project Idea");
  return missing;
}

export function missingCareerFields({ name, email, contact, message, resume }) {
  const missing = [];
  if (isBlank(name)) missing.push("Name");
  if (isBlank(email)) missing.push("Email");
  if (!hasPhoneNumber(contact)) missing.push("Contact Number");
  if (isBlank(message)) missing.push("Message");
  if (!resume) missing.push("Resume");
  return missing;
}

// "Filled" drives the active/inactive submit button style (company is optional).
export function isContactFormFilled({ name, email, contact, idea }) {
  return [name, email, contact, idea].every((v) => v.trim() !== "");
}

export function isCareerFormFilled(form) {
  return Object.values(form).every((v) =>
    typeof v === "string" ? v.trim() !== "" : v !== null,
  );
}
