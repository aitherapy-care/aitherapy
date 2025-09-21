import { UserStoreProvider } from '@providers/userStoreProvider';

import Login from '@containers/Login/Login';

export default async function LoginPage(
  props: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  }
) {
  const searchParams = await props.searchParams;
  return (
    <UserStoreProvider>
      <Login searchParams={searchParams} />
    </UserStoreProvider>
  );
}
