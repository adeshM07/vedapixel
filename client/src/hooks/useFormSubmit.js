import { useRef, useState } from "react";
import toast from "react-hot-toast";

/**
 * State and submit flow shared by the site's forms: validate, block a second
 * click while sending, show the result, clear on success, keep input on failure.
 *
 * `initialValues` must be a stable (module-level) object.
 */
export function useFormSubmit({
  initialValues,
  getMissingFields,
  send,
  successMessage,
  errorMessage,
  missingToastOptions,
}) {
  const [values, setValues] = useState(initialValues);
  const sendingRef = useRef(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const setField = (name, value) => setValues((current) => ({ ...current, [name]: value }));

  const submit = async (event) => {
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
