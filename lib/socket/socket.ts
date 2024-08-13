import { io } from 'socket.io-client';

const URL =
  process.env.NEXT_PUBLIC_ENVIRONMENT === 'local'
    ? 'http://localhost:3000'
    : window.location.href;

const socket = io(URL, {
  autoConnect: false,
});

export default socket;
