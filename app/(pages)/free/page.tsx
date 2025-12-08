import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UIStoreProvider } from '@providers/uiStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import FreeHome from '@containers/Free/FreeHome';

const Free = () => {
  return (
    <UserStoreProvider>
      <UIStoreProvider>
        <ReferralStoreProvider>
          <FreeHome />
        </ReferralStoreProvider>
      </UIStoreProvider>
    </UserStoreProvider>
  );
};

export default Free;
