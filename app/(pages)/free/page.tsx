import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import FreeHome from '@containers/Free/FreeHome';

const Free = () => {
  return (
    <UserStoreProvider>
      <ReferralStoreProvider>
        <FreeHome />
      </ReferralStoreProvider>
    </UserStoreProvider>
  );
};

export default Free;
