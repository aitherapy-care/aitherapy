import { useEffect, useState } from 'react';

/* If the difference between screen height and visual viewport height
 * is larger than 300px, it's highly likely that virtual keyboard
 * is open
 */
const threshold = 300;

export default function useVirtualKeyboard() {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (!window.visualViewport) return;

      const viewportHeight = window.visualViewport.height;
      const screenHeight = window.screen.height;

      setIsKeyboardOpen(screenHeight - threshold > viewportHeight);
    };

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
      handleResize();
    }

    return () => {
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleResize);
      }
    };
  }, []);

  return isKeyboardOpen;
}
