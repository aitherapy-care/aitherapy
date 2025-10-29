import { useEffect, useState } from 'react';

// If the difference between window height and visual viewport height
// is larger than 150px, it's highly likely that virtual keyboard
// is open
const threshold = 150;

export default function useVirtualKeyboard() {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (!window.visualViewport) return;

      const viewportHeight = window.visualViewport.height;
      const windowHeight = window.innerHeight;

      setIsKeyboardOpen(windowHeight - viewportHeight > 150);
    };

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
      handleResize(); // Check initial state
    }

    return () => {
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleResize);
      }
    };
  }, []);

  return isKeyboardOpen;
}
