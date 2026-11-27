import type { ComponentProps } from "react";
import type { IconType } from "react-icons/lib";

export interface FloatingLabelInputProps extends ComponentProps<"input"> {
  type?: string;
  id: string;
  label: string;
  error?: string;
  isOptional?: boolean;
  icon?: IconType;
  className?: string;
}

function FloatingLabelInput({
  type = "text",
  label,
  id,
  isOptional = false,
  error,
  className = "",
  icon,
  ...rest
}: FloatingLabelInputProps) {
  const Icon = icon;

  return (
    <div className={`relative ${className}`}>
      <label
        htmlFor={id}
        className={`absolute -top-4 right-4 bg-white px-2 ${error ? "text-primary-red" : ""}`}
      >
        {label}
        {!isOptional && (
          <span className="text-primary-red font-semibold">*</span>
        )}
      </label>
      <input
        {...rest}
        type={type}
        id={id}
        className={`w-full transition-colors duration-200 border-2 border-light-gray hover:border-gray-100 rounded-lg p-2 ps-4 outline-none focus:ring-3 ${error ? "focus:border-primary-red focus:ring-primary-red/70" : "focus:border-primary-blue  focus:ring-primary-blue/70"}  caret-primary-blue`}
      />
      {Icon && (
        <span
          aria-hidden
          className={`pe-4 absolute top-1/2 -translate-y-1/2 left-0 ${error ? "text-primary-red" : "text-gray-500"}`}
        >
          {<Icon size={20} />}
        </span>
      )}
    </div>
  );
}

export default FloatingLabelInput;
