import chatStore from '@/store';

export const handleReceiveTherapyMessage = (message: string) => {
  const addAitMessageToStore = chatStore(state => state.addAitMessage);
  addAitMessageToStore(message);
}