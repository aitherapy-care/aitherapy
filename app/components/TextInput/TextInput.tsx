"use client";
import { forwardRef, useState } from "react";

type TextInputProps = {
  placeholder?: string;
};

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ placeholder }, ref) => {
    const [value, setValue] = useState("");

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setValue(event.target.value);
    };

    return (
      <input
        ref={ref}
        type="text"
        placeholder={placeholder}
        className="input h-8 text-sm md:h-12 md:text-base md:leading-6 input-bordered input-primary bg-input-bg w-full max-w-xs focus:outline-none"
        value={value}
        onChange={handleChange}
      />
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;
