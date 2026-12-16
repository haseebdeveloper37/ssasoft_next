/** The error message under a form field (linked to it with aria-describedby). */
export default function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} className="form-field-error" role="alert">
      {message}
    </span>
  );
}
