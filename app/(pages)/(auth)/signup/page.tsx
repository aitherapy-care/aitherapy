import { Toaster } from 'react-hot-toast';

import { UserStoreProvider } from '@providers/userStoreProvider';

import Signup from '@containers/Signup/Signup';

export default function SignupPage() {
  return (
    <UserStoreProvider>
      <Toaster />
      <Signup />
    </UserStoreProvider>
  );
}
