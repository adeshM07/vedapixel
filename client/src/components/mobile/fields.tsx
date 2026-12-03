import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

// 16px text stops iOS zooming into a focused field.
const CONTROL = "w-full rounded-lg border border-accent-deep bg-bg text-base text-fg focus:border-accent";

// The country list is solid, so the fields underneath cannot show through it. The "!" beats the
// translucent rules in src/CSS, which larger screens still use.
const PHONE_BOX = [
  "rounded-lg border border-accent-deep focus-within:border-accent",
  "[&_.country-list]:bg-surface-raised! [&_.country-list]:text-fg! [&_.country-list]:backdrop-filter-none!",
  "[&_.country-list]:z-20! [&_.dial-code]:text-fg-subtle! [&_.country.highlight]:bg-fg/16!",
].join(" ");

const Field = ({ id, label, children }: { id: string; label: string; children: ReactNode }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-[13px] text-fg-muted">
      {label}
    </label>
    {children}
  </div>
);

type TextProps = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string };

export const TextField = ({ id, label, ...props }: TextProps) => (
  <Field id={id} label={label}>
    <input id={id} className={`${CONTROL} h-12 px-3.5`} {...props} />
  </Field>
);

type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { id: string; label: string };

export const TextArea = ({ id, label, ...props }: AreaProps) => (
  <Field id={id} label={label}>
    <textarea id={id} rows={4} className={`${CONTROL} h-[126px] resize-none px-3.5 py-3`} {...props} />
  </Field>
);

type PhoneProps = { id: string; label: string; value: string; onChange: (value: string) => void };

export const PhoneField = ({ id, label, value, onChange }: PhoneProps) => (
  <Field id={id} label={label}>
    <PhoneInput
      country="in"
      value={value}
      onChange={onChange}
      countryCodeEditable={false}
      enableSearch={false}
      inputProps={{ name: "contact", id, autoComplete: "tel" }}
      containerClass={PHONE_BOX}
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
      buttonStyle={{ background: "transparent", border: "none", borderRight: "1px solid var(--color-accent-deep)" }}
    />
  </Field>
);
