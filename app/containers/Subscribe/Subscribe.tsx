import { motion } from 'framer-motion';
import { X } from 'lucide-react';

import { useUIStore } from '@providers/uiStoreProvider';

export default function Subscribe() {
  const { setIsSubscribeOverlayVisible } = useUIStore(state => state);

  return (
    <motion.div
      className="bg-light-base bg-chat-bg absolute inset-0 z-20 flex h-svh w-screen max-w-screen flex-col items-center gap-3 overflow-x-hidden overflow-y-auto bg-cover bg-top bg-no-repeat p-4 py-6 md:py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0 }}
    >
      <X
        className="absolute top-4 right-4 z-50 text-2xl text-gray-500 hover:cursor-pointer sm:top-8 sm:right-8"
        onClick={() => setIsSubscribeOverlayVisible(false)}
      />
      <h1>You have reached today&apos;s limit</h1>
    </motion.div>
  );
}
