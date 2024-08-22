import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function useUserHistory(uid: string) {
  const { data, error, isLoading } = useSWR(
    `/api/user/${uid}/get-history`,
    fetcher,
  );

  return {
    data,
    isLoading,
    isError: error,
  };
}
