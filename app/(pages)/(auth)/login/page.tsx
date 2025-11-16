import { ReferralStoreProvider } from '@providers/referralStoreProvider';
import { UserStoreProvider } from '@providers/userStoreProvider';

import Login from '@containers/Login/Login';

export default async function LoginPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  return (
    <UserStoreProvider>
      <ReferralStoreProvider>
        <Login searchParams={searchParams} />
      </ReferralStoreProvider>
    </UserStoreProvider>
  );
}
