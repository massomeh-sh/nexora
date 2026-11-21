import React, { useEffect, useRef, useState } from "react";
import { MdArrowDropDown } from "react-icons/md";

interface ComboboxFieldProps {
  id: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  inputRef: React.Ref<HTMLInputElement>;
  error?: string;
  disabled?: boolean;
  className?: "";
  optional?: boolean;
}

function ComboboxField({
  id,
  label,
  options,
  value,
  onChange,
  onBlur,
  inputRef,
  error,
  optional = false,
  disabled,
  className = "",
}: ComboboxFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropDownRef = useRef<HTMLDivElement>(null);

  const filtered = options.filter((o) => o.includes(value));

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropDownRef.current &&
        !dropDownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className={`flex flex-col gap-3 relative ${className}`}>
      <label htmlFor={id} className="text-dark-blue flex gap-0.5 w-fit">
        <span>{label}</span>
        {!optional && (
          <span className="text-primary-red font-bold -mt-1">*</span>
        )}
      </label>

      <div ref={dropDownRef} className="relative">
        <input
          ref={inputRef}
          id={id}
          value={value}
          disabled={disabled}
          autoComplete="off"
          onFocus={() => setIsOpen(true)}
          onBlur={() => {
            onBlur?.();
            setIsOpen(false);
          }}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          className={`w-full outline-none border p-3 rounded-lg px-4 focus:border-primary-blue disabled:bg-lightest-gray ${error ? "border-primary-red" : "border-light-gray"}`}
        />
        <button
          type="button"
          onClick={() => setIsOpen((pre) => !pre)}
          onMouseDown={(e) => e.preventDefault()}
          aria-expanded={isOpen}
          aria-label="مشاهده همه گزینه ها"
          className="cursor-pointer pointer-events-auto absolute left-3 top-1/2 -translate-y-1/2 "
        >
          <MdArrowDropDown
            size={26}
            className={`${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isOpen && (
          <ul className="absolute z-50 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border border-light-gray bg-white">
            {filtered.map((option) => (
              <li
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSelect(option)}
                key={option}
                className="cursor-pointer px-4 py-2 hover:bg-gray-100"
              >
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && <p className="text-sm text-primary-red">{error}</p>}
    </div>
  );
}

export default ComboboxField;
