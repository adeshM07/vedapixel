import type { ChangeEvent, FormEvent } from "react";
import type { ContactValues } from "../../types/forms";
import { PhoneField, TextArea, TextField } from "./fields";
import { BUTTON_PRIMARY, CARD } from "./styles";

type Props = {
  /** Keeps field ids unique when two forms share a page. */
  idPrefix: string;
  submitLabel: string;
  values: ContactValues;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onPhoneChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
};

/** The "tell us about your project" card used on the phone home and contact pages. */
const ProjectForm = ({ idPrefix, submitLabel, values, onChange, onPhoneChange, onSubmit }: Props) => (
  <div className={`${CARD} flex flex-col gap-3.5 rounded-2xl p-5`}>
    <h2 className="font-garotaSans text-xl font-normal leading-[26px] text-accent">
      Find Your Way Forward, we&apos;re here to support.
    </h2>
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3.5">
      <TextField id={`${idPrefix}-name`} label="Name *" name="name" autoComplete="name" value={values.name} onChange={onChange} />
      <TextField
        id={`${idPrefix}-company`}
        label="Company Name"
        name="company"
        autoComplete="organization"
        value={values.company}
        onChange={onChange}
      />
      <PhoneField id={`${idPrefix}-contact`} label="Contact Number *" value={values.contact} onChange={onPhoneChange} />
      <TextField
        id={`${idPrefix}-email`}
        label="Email Id *"
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={onChange}
      />
      <TextArea id={`${idPrefix}-idea`} label="Project Idea *" name="idea" value={values.idea} onChange={onChange} />
      <button type="submit" className={BUTTON_PRIMARY}>
        {submitLabel}
      </button>
    </form>
  </div>
);

export default ProjectForm;
