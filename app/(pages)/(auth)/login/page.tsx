
import { UserStoreProvider } from '@providers/userStoreProvider';

import Login from '@containers/Login/Login';

export default function LoginPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  return (
    <UserStoreProvider>
      <Login searchParams={searchParams} />
    </UserStoreProvider>
  );
}
