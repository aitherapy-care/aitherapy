import Login from '@containers/Login/Login';

export default function LoginPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  return <Login searchParams={searchParams} />;
}
