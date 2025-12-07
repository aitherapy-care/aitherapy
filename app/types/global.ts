type AuthProvider = 'google.com' | 'password' | 'apple.com';

type Environment = 'development' | 'staging' | 'production';

type Message = {
  text?: string;
  sender: 'User' | 'aitherapy';
  isPending?: boolean;
};

type oneToNine = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type zeroToNine = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

type YYYY = `19${zeroToNine}${zeroToNine}` | `20${zeroToNine}${zeroToNine}`;
type MM = `0${oneToNine}` | `1${0 | 1 | 2}`;
type DD = `${0}${oneToNine}` | `${1 | 2}${zeroToNine}` | `3${0 | 1}`;
type RawDateString = `${DD}-${MM}-${YYYY}`;
