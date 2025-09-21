import { type ChangeEvent, forwardRef, useRef, useState } from 'react';

import { reauthenticateUser } from '@lib/firebase/auth';

import Spinner from '@components/Spinner';
import TextInput, { TextInputHandle } from '@components/TextInput';

import DeleteAccountModal from './DeleteAccountModal';

export type Mode = 'reauthentication' | 'deletion';
export type ProviderId = 'password' | 'google.com' | 'apple.com';

type ReauthenticationModalProps = {
  providers: ProviderId[];
};

function getProviderDisplayName(providerId: ProviderId) {
  switch (providerId) {
    case 'password':
      return 'Email & Password';
    case 'google.com':
      return 'Google';
    case 'apple.com':
      return 'Apple';
  }
}

const getErrorMessage = (error: any) => {
  switch (error.code) {
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/user-mismatch':
      return 'Authentication failed. Please try again.';
    case 'auth/requires-recent-login':
      return 'Please reauthenticate before deleting your account.';
    case 'auth/popup-closed-by-user':
      return 'Authentication cancelled. Please try again.';
    default:
      return error.message || 'An error occurred. Please try again.';
  }
};

const ReauthenticationModal = forwardRef<
  HTMLDialogElement,
  ReauthenticationModalProps
>(function ReauthenticationModal({ providers }, ref) {
  const [isPending, setIsPending] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [mode, setMode] = useState<Mode>('reauthentication');
  const [selectedProvider, setSelectedProvider] = useState<ProviderId>(
    providers[0],
  );

  const passwordRef = useRef<TextInputHandle>(null);

  const mapProviders = () =>
    providers.map(provider => (
      <option key={provider} value={provider}>
        {getProviderDisplayName(provider)}
      </option>
    ));

  const handleProviderSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedProvider(e.target.value as ProviderId);
    setErrorText('');
  };

  const handleClickConfirmIdentityButton = async () => {
    if (!selectedProvider) return;

    setErrorText('');

    if (selectedProvider !== 'password') {
      try {
        setIsPending(true);
        await reauthenticateUser(selectedProvider);
        setMode('deletion');
      } catch (error: any) {
        setErrorText(getErrorMessage(error));
      } finally {
        setIsPending(false);
      }

      return;
    }

    const passwordValue = passwordRef.current?.getValue() || '';

    const isPasswordValid = passwordRef.current?.checkValidity();

    if (!isPasswordValid) {
      return;
    }

    try {
      setIsPending(true);
      await reauthenticateUser(selectedProvider, passwordValue);
      setMode('deletion');
    } catch (error: any) {
      passwordRef.current?.setHasError(true);
      passwordRef.current?.setErrorText(getErrorMessage(error));
    } finally {
      setIsPending(false);
    }
  };

  const handleDialogClose = () => {
    setIsPending(false);
    setMode('reauthentication');
  };

  const reauthenticateContent = (
    <>
      <h3 className="text-center text-lg font-bold">Reauthenticate</h3>
      <p className="py-4 text-center text-sm text-pretty md:text-base">
        Deleting your account is a security-sensitive operation that requires
        you to verify your identity as this account&apos;s owner.
      </p>
      {providers.length > 1 ? (
        <div className="flex flex-col items-center justify-center gap-2 md:flex-row">
          <span className="text-sm md:text-base">
            Please select sign in method to verify:&nbsp;
          </span>
          <select
            onChange={handleProviderSelectChange}
            className="select select-primary select-sm"
            defaultValue="default"
          >
            <option disabled value="default">
              Select sign in method
            </option>
            {mapProviders()}
          </select>
        </div>
      ) : null}
      <div className="modal-action flex-col items-center justify-center gap-6">
        {selectedProvider === 'password' ? (
          <>
            <p className="text-sm md:text-base">
              Enter your password to verify:{' '}
            </p>
            <TextInput
              ref={passwordRef}
              placeholder="Password"
              name="Password"
              type="password"
              required
            />
          </>
        ) : null}
        <button
          disabled={!selectedProvider || isPending}
          onClick={handleClickConfirmIdentityButton}
          className="btn btn-primary rounded-full text-white disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-neutral-600"
        >
          Confirm Identity
        </button>
      </div>
      {selectedProvider !== 'password' && errorText.trim().length ? (
        <div>
          <p className="mt-4 text-center text-sm text-pretty text-red-500 md:text-base">
            {errorText}
          </p>
        </div>
      ) : null}
    </>
  );

  return (
    <dialog
      ref={ref}
      onClose={handleDialogClose}
      className="modal md:modal-middle mt-2 items-start"
    >
      <div className="modal-box sm:max-w-xl">
        {isPending ? <Spinner isOverlay /> : null}
        {mode === 'reauthentication' ? (
          reauthenticateContent
        ) : (
          <DeleteAccountModal setIsPending={setIsPending} />
        )}
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
});

ReauthenticationModal.displayName = 'ReauthenticationModal';

export default ReauthenticationModal;
