import { useState, UIEvent } from "react";

const useShadowOnScroll = () => {
  const [scrollTop, setScrollTop] = useState(0);

  const onScrollHandler = (event: UIEvent<HTMLDivElement>) => {
    setScrollTop((event.target as HTMLElement).scrollTop);
  };

  const getShadow = () => {
    const shouldHaveShadow = scrollTop > 0;

    let boxShadow = 'none';

    if (shouldHaveShadow) {
      boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)';
    }

    return boxShadow;
  }

  return { onScrollHandler, boxShadow: getShadow() };
}

export default useShadowOnScroll;
