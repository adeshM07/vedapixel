import type { ChangeEvent, FormEvent } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import type { ContactValues } from "../../../types/forms";
import { BUTTON_PRIMARY, CARD } from "../../../components/mobile/styles";

type Props = {
  values: ContactValues;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onPhoneChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
};

// 16px text stops iOS zooming into a focused field.
const CONTROL =
  "w-full rounded-lg border border-accent-deep bg-bg text-base text-fg focus:border-accent";

const FIELDS = [
  { name: "name", label: "Name *", type: "text", autoComplete: "name" },
  { name: "company", label: "Company Name", type: "text", autoComplete: "organization" },
] as const;

const Field = ({ id, label, children }: { id: string; label: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-[13px] text-fg-muted">
      {label}
    </label>
    {children}
  </div>
);

const MobileContactForm = ({ values, onChange, onPhoneChange, onSubmit }: Props) => (
  <section className="px-5 pb-8">
    <div className={`${CARD} flex flex-col gap-3.5 rounded-2xl p-5`}>
      <h2 className="font-garotaSans text-xl font-normal leading-[26px] text-accent">
        Find Your Way Forward, we&apos;re here to support.
      </h2>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3.5">
        {FIELDS.map(({ name, label, type, autoComplete }) => (
          <Field key={name} id={`home-${name}`} label={label}>
            <input
              id={`home-${name}`}
              name={name}
              type={type}
              autoComplete={autoComplete}
              value={values[name]}
              onChange={onChange}
              className={`${CONTROL} h-12 px-3.5`}
            />
          </Field>
        ))}
        <Field id="home-contact" label="Contact Number *">
          <PhoneInput
            country="in"
            value={values.contact}
            onChange={onPhoneChange}
            countryCodeEditable={false}
            enableSearch={false}
            inputProps={{ name: "contact", id: "home-contact", autoComplete: "tel" }}
            containerClass="rounded-lg border border-accent-deep focus-within:border-accent"
            inputStyle={{
              width: "100%",
              height: "46px",
              background: "transparent",
              border: "none",
              borderRadius: "8px",
              color: "var(--color-fg)",
              fontSize: "16px",
              paddingLeft: "56px",
            }}
            buttonStyle={{
              background: "transparent",
              border: "none",
              borderRight: "1px solid var(--color-accent-deep)",
            }}
          />
        </Field>
        <Field id="home-email" label="Email Id *">
          <input
            id="home-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            className={`${CONTROL} h-12 px-3.5`}
          />
        </Field>
        <Field id="home-idea" label="Project Idea *">
          <textarea
            id="home-idea"
            name="idea"
            rows={4}
            value={values.idea}
            onChange={onChange}
            className={`${CONTROL} h-[126px] resize-none px-3.5 py-3`}
          />
        </Field>
        <button type="submit" className={BUTTON_PRIMARY}>
          Get in Touch
        </button>
      </form>
    </div>
  </section>
);

export default MobileContactForm;
