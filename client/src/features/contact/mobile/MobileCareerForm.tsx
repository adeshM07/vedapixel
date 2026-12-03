import type { ChangeEvent, FormEvent } from "react";
import { Upload } from "lucide-react";
import { PhoneField, TextArea, TextField } from "../../../components/mobile/fields";
import { BUTTON_PRIMARY, CARD } from "../../../components/mobile/styles";
import type { CareerValues } from "../../../types/forms";

type Props = {
  values: CareerValues;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onPhoneChange: (value: string) => void;
  onResume: (file: File) => void;
  onSubmit: (e: FormEvent) => void;
};

const MobileCareerForm = ({ values, onChange, onPhoneChange, onResume, onSubmit }: Props) => (
  <div className={`${CARD} flex flex-col gap-3.5 rounded-2xl p-5`}>
    <h2 className="font-garotaSans text-xl font-normal leading-[26px] text-accent">Tell us about yourself</h2>
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3.5">
      <TextField id="career-name" label="Name *" name="name" autoComplete="name" value={values.name} onChange={onChange} />
      <TextField
        id="career-email"
        label="Email Id *"
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={onChange}
      />
      <PhoneField id="career-contact" label="Contact Number *" value={values.contact} onChange={onPhoneChange} />
      <div>
        <input
          id="career-resume"
          type="file"
          name="resume"
          accept=".pdf,.doc,.docx"
          className="peer sr-only"
          // Cleared first, so the same file can be chosen again after a submit.
          onClick={(e) => (e.currentTarget.value = "")}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onResume(file);
          }}
        />
        <label
          htmlFor="career-resume"
          className="flex h-14 cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-dashed border-accent px-3.5 text-[15px] text-accent-strong peer-focus-visible:outline-2 peer-focus-visible:outline-accent-strong"
        >
          <Upload size={20} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
          <span className="truncate">{values.resume ? values.resume.name : "Upload Your Resume *"}</span>
        </label>
      </div>
      <TextArea id="career-message" label="Any Message *" name="message" value={values.message} onChange={onChange} />
      <button type="submit" className={BUTTON_PRIMARY}>
        Submit
      </button>
    </form>
  </div>
);

export default MobileCareerForm;
