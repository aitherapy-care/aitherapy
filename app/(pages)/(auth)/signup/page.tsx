import { Toaster } from 'react-hot-toast';

import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import Signup from '@containers/Signup/Signup';

export default function SignupPage() {
  return (
    <UserStoreProvider>
      <ReferralStoreProvider>
        <Toaster />
        <Signup />
      </ReferralStoreProvider>
    </UserStoreProvider>
  );
}
