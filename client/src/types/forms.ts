/** Field values of the site's forms. */
export type ContactValues = {
  name: string;
  company: string;
  email: string;
  contact: string;
  idea: string;
};

export type CareerValues = {
  name: string;
  email: string;
  contact: string;
  message: string;
  resume: File | null;
};
