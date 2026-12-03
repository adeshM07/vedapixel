import { useRef, useState, type ChangeEvent } from "react";
import toast, { type ToastOptions } from "react-hot-toast";

type Options<V> = {
  initialValues: V;
  getMissingFields: (values: V) => string[];
  send: (values: V) => Promise<void>;
  successMessage: string;
  errorMessage: string;
  missingToastOptions?: ToastOptions;
};

/**
 * State and submit flow shared by the site's forms: validate, block a second
 * click while sending, show the result, clear on success, keep input on failure.
 *
 * `initialValues` must be a stable (module-level) object.
 */
export function useFormSubmit<V extends object>({
  initialValues,
  getMissingFields,
  send,
  successMessage,
  errorMessage,
  missingToastOptions,
}: Options<V>) {
  const [values, setValues] = useState(initialValues);
  const sendingRef = useRef(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const setField = <K extends keyof V>(name: K, value: V[K]) => setValues((current) => ({ ...current, [name]: value }));

  const submit = async (event?: { preventDefault?: () => void }) => {
    event?.preventDefault?.();
    if (sendingRef.current) return;

    const missing = getMissingFields(values);
    if (missing.length > 0) {
      toast.error(`Please fill: ${missing.join(", ")}`, missingToastOptions);
      return;
    }

    sendingRef.current = true;
    try {
      await send(values);
      toast.success(successMessage);
      setValues(initialValues);
    } catch (error) {
      console.error(error);
      toast.error(errorMessage);
    } finally {
      sendingRef.current = false;
    }
  };

  return { values, handleChange, setField, submit };
}
