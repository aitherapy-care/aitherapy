type AuthProvider = 'google.com' | 'password' | '';

type Environment = 'development' | 'staging' | 'production';

type Message = {
  text?: string;
  sender: 'User' | 'aitherapy';
  isPending?: boolean;
};

type SocketEvents = 'user message' | 'ait message';
