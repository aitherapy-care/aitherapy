import Login from '@containers/Login/Login';

import { UserStoreProvider } from '@providers/userStoreProvider';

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
