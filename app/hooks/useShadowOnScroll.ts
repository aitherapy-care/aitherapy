import { UIEvent, useState } from 'react';

type ShadowType = 'top' | 'bottom';

const useShadowOnScroll = (type: ShadowType = 'bottom') => {
  const [scrollTop, setScrollTop] = useState(0);
  console.log('hello')

  const onScrollHandler = (event: UIEvent<HTMLDivElement>) => {
    setScrollTop((event.target as HTMLElement).scrollTop);
  };

  const getShadow = () => {
    const shouldHaveShadow = scrollTop > 0;

    let boxShadow = 'none';

    if (shouldHaveShadow) {
      boxShadow =
        type === 'top'
          ? '1px -3px 9px -1px rgba(0,0,0,0.1)'
          : '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)';
    }

    return boxShadow;
  };

  return { onScrollHandler, boxShadow: getShadow() };
};

export default useShadowOnScroll;
