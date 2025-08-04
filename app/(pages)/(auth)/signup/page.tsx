import { UserStoreProvider } from '@providers/userStoreProvider';

import Signup from '@containers/Signup/Signup';

export default function SignupPage() {
  return (
    <UserStoreProvider>
      <Signup />
    </UserStoreProvider>
  );
}
