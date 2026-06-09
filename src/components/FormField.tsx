import type { ChangeEventHandler } from "react";

type FormFieldProps = {
  label: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  type?: string;
  placeholder?: string;
  required?: boolean;
};

export default function FormField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: FormFieldProps) {
  return (
    <div>
      <label className="field-label">
        {label}
        {required ? <span className="ml-1 text-red-600">*</span> : null}
      </label>
      <input className="input-field mt-2" type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} />
    </div>
  );
}
