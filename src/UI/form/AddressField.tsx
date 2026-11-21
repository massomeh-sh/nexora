import type React from "react";

interface AddressFieldProps extends React.HTMLProps<HTMLInputElement> {
  label: string;
  placeholder?: string;
  optional?: boolean;
  id: string;
  error?: string;
  type?: string;
  className?: string;
}

function AddressField({
  type = "text",
  id,
  error,
  label,
  placeholder,
  optional = false,
  className = "",
  ...props
}: AddressFieldProps) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <label htmlFor={id} className="text-dark-blue flex gap-0.5">
        <span>{label}</span>
        {!optional && (
          <span className="text-primary-red font-bold -mt-1">*</span>
        )}
      </label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        {...props}
        className={`outline-none border p-3 placeholder:text-gray-400 placeholder:font-bold rounded-lg px-4 focus:border-primary-blue ${error ? "border-primary-red focus:border-primary-red" : "border-light-gray"} disabled:bg-lightest-gray disabled:cursor-not-allowed disabled:caret-transparent caret-primary-blue`}
      />
      {error && (
        <p className="text-sm max-md:text-[12px] text-primary-red mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default AddressField;
