import { UserRecord } from 'next-firebase-auth-edge/lib/auth/user-record';

import { Chat, Input } from '@components/Chat';
import WelcomeAnimation from '@components/WelcomeAnimation';

import styles from './Home.module.css';
import HomeHeader from './HomeHeader';

type HomeProps = {
  user: UserRecord;
};

const Home = ({ user }: HomeProps) => {
  return (
    <main className="flex h-screen w-screen flex-col items-center justify-between overflow-hidden bg-light-base px-2 sm:px-6">
      <HomeHeader user={user} />
      <WelcomeAnimation removeBackground />
      <section
        className={`${styles.customScrollbar} 3xl:w-[55vw] mt-[68px] h-full flex w-full flex-col gap-y-5 overflow-y-auto overflow-x-hidden [&>*:first-child]:mt-auto px-8 py-4 sm:px-16 sm:mt-[72px] md:px-20 md:mt-[76px] lg:w-[70vw]`}
      >
        <Chat
          message={{
            sender: 'aitherapy',
            text: 'Hello! It is nice to connect with you. Is there anything on your mind that you would like to talk about today?',
          }}
        />
        <Chat
          message={{
            sender: 'User',
            text: 'Hello! It is nice to connect with you. Is there anything on your mind that you would like to talk about today?',
          }}
        />
        <Chat
          message={{
            sender: 'aitherapy',
            text: 'Hello! It is nice to connect with you. Is there anything on your mind that you would like to talk about today?',
          }}
        />
      </section>
      <section className="3xl:w-[45vw] h-[20vh] w-full pt-1 sm:px-16 md:px-20 lg:w-[60vw]">
        <Input />
      </section>
    </main>
  );
};

export default Home;
