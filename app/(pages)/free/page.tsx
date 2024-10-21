import { UserStoreProvider } from '@providers/userStoreProvider';

import FreeHome from '@containers/Free/FreeHome';

const Free = () => {
  return (
    <UserStoreProvider>
      <FreeHome />
    </UserStoreProvider>
  );
};

export default Free;
