import type { ButtonHTMLAttributes } from "react";

/**
 * Form submit button: animated border until the form is filled, solid after.
 * (`active-btn` and `rotating-btn` are defined in the global stylesheets.)
 */
export function SubmitButton({
  filled,
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { filled: boolean }) {
  return <button type={type} className={`${filled ? "active-btn" : "rotating-btn"} ${className}`} {...props} />;
}
