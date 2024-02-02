"use client";
import {
  forwardRef,
  useRef,
  useState,
  useImperativeHandle,
  useCallback,
  useEffect
} from "react";

type TextInputProps = React.HTMLProps<HTMLInputElement>;
export type TextInputHandle = {
  checkValidity: () => boolean;
  getValue: () => string;
};

const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;

const TextInput = forwardRef<TextInputHandle, TextInputProps>(
  (
    {
      placeholder = "",
      type = "text",
      value = "",
      required,
      name = "This field",
    },
    ref
  ) => {
    const [inputValue, setInputValue] = useState(`${value}`);
    const [hasError, setHasError] = useState(false);
    const [errorText, setErrorText] = useState("");
    const [touched, setTouched] = useState(false);

    const inputRef = useRef(null);

    useImperativeHandle(ref, () => ({
      checkValidity: () => {
        setTouched(true);
        return handleValidity();
      },
      getValue: () => inputValue,
    }));

    const handleValidity = useCallback(() => {
      console.log('inputValue', inputValue)
      if (required && !inputValue) {
        setHasError(true);
        setErrorText(`${name} is required to proceed`);
        return false;
      } else if (
        type === "email" &&
        !new RegExp(emailPattern).test(inputValue)
      ) {
        setHasError(true);
        setErrorText(`${name} is not valid`);
        return false;
      }

      setHasError(false);
      return true;
    }, [inputValue, name, required, type]);

    useEffect(() => {
      if (touched) {
        handleValidity();
      }
    }, [handleValidity, touched]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(event.currentTarget.value);
    };

    const errorElement = hasError && (
      <p className="text-red-500 text-sm mt-2">{errorText}</p>
    );

    return (
      <div>
        <input
          ref={inputRef}
          type={type}
          placeholder={placeholder}
          className={`input h-8 text-sm md:h-12 md:text-base md:leading-6 input-bordered input-primary bg-input-bg w-full max-w-xs focus:outline-none ${
            hasError ? "input-error" : ""
          }`}
          value={inputValue}
          onChange={handleChange}
        />
        {errorElement}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;
