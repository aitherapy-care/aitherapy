import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import WelcomeAnimation from '@components/WelcomeAnimation';

import ChatView from './ChatView';
import HomeHeader from './HomeHeader';

type HomeProps = {
  user: UserRecord;
};

const Home = ({ user }: HomeProps) => {
  return (
    <main className="flex h-screen w-screen flex-col items-center justify-between overflow-hidden bg-light-base px-2 sm:px-6">
      <HomeHeader user={user} />
      <WelcomeAnimation removeBackground />
      <ChatView />
    </main>
  );
};

export default Home;
