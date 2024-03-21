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
  mustBeSameWith?: RefObject<TextInputHandle>;
};
export type TextInputHandle = {
  checkValidity: () => boolean;
  getValue: () => string;
  getName: () => string;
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
    }));

    const handleValidity = useCallback(() => {
      if (required && !inputValue) {
        setHasError(true);
        setErrorText(`${name} is required to proceed`);
        return false;
      }

      if (type === 'email' && !new RegExp(emailPattern).test(inputValue)) {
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

        if (mustBeSameWith?.current?.getValue() !== inputValue) {
          setHasError(true);
          setErrorText(
            `${name} must be the same as ${mustBeSameWith?.current?.getName()}`,
          );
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
      <p className="mt-2 text-sm text-red-500">{errorText}</p>
    );

    return (
      <div className="w-full">
        <input
          ref={inputRef}
          type={type}
          placeholder={placeholder}
          className={`input input-bordered input-primary h-8 w-full max-w-xs bg-input-bg text-sm focus:outline-none md:h-12 md:text-base md:leading-6 ${
            hasError ? 'input-error' : ''
          }`}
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
