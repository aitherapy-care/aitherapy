'use client';
import {
  forwardRef,
  RefObject,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

type TextInputProps = React.ComponentPropsWithoutRef<'input'> & {
  mustBeSameWith?: RefObject<TextInputHandle | null>;
  fullWidth?: boolean;
};
export type TextInputHandle = {
  checkValidity: () => boolean;
  getValue: () => string;
  getName: () => string;
  setHasError: (value: boolean) => void;
  setErrorText: (value: string) => void;
};

const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;

const TextInput = forwardRef<TextInputHandle, TextInputProps>(
  (
    {
      placeholder = '',
      type = 'text',
      value = '',
      required,
      name = 'This field',
      mustBeSameWith = null,
      fullWidth = false,
    },
    ref,
  ) => {
    const [inputValue, setInputValue] = useState(`${value}`);
    const [hasError, setHasError] = useState(false);
    const [errorText, setErrorText] = useState('');
    const [touched, setTouched] = useState(false);

    const inputRef = useRef(null);

    useImperativeHandle(ref, () => ({
      checkValidity: () => {
        setTouched(true);
        return handleValidity();
      },
      getValue: () => inputValue || '',
      getName: () => name || '',
      setHasError: (value: boolean) => setHasError(value),
      setErrorText: (value: string) => setErrorText(value),
    }));

    const handleValidity = useCallback(() => {
      if (required && !inputValue) {
        setHasError(true);
        setErrorText(`${name} is required to proceed`);
        return false;
      }

      if (
        type === 'email' &&
        !new RegExp(emailPattern).test(inputValue.toLowerCase())
      ) {
        setHasError(true);
        setErrorText(`${name} is not valid`);
        return false;
      }

      if (type === 'password') {
        if (inputValue.length < 8) {
          setHasError(true);
          setErrorText(`${name} must be at least 8 characters`);
          return false;
        }

        if (
          mustBeSameWith &&
          mustBeSameWith?.current?.getValue() !== inputValue
        ) {
          setHasError(true);
          setErrorText(`${mustBeSameWith?.current?.getName()}s do not match`);
          return false;
        }
      }

      setHasError(false);
      return true;
    }, [inputValue, mustBeSameWith, name, required, type]);

    useEffect(() => {
      if (touched) {
        handleValidity();
      }
    }, [handleValidity, touched]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(event.currentTarget.value);
    };

    const errorElement = hasError && (
      <p className="mt-2 max-w-xs text-sm text-red-500">{errorText}</p>
    );

    return (
      <div className={`${fullWidth ? 'w-full' : ''}`}>
        <input
          ref={inputRef}
          type={type}
          placeholder={placeholder}
          className={`input input-bordered input-primary bg-input-bg min-h-8 w-full max-w-xs text-base focus:outline-hidden md:h-12 md:leading-6 ${
            hasError ? 'border-red-600' : ''
          } lg:min-w-80`}
          value={inputValue}
          onChange={handleChange}
        />
        {errorElement}
      </div>
    );
  },
);

TextInput.displayName = 'TextInput';

export default TextInput;
