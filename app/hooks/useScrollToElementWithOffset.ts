'use client';

import { type Ref, useCallback } from 'react';

export default function useScrollToElementWithOffset() {
  const scrollToElementWithOffset = useCallback(
    <T extends HTMLElement>(reference: Ref<T> | string, offset: number) => {
      if (typeof reference === 'string') {
        const element = document.querySelector(reference) as HTMLElement;
        if (!element) {
          return;
        }
        const rect = element.getBoundingClientRect();
        const top = scrollY + rect.top - offset;
        scrollTo({ top, behavior: 'smooth' });
        return;
      }

      if (!reference || typeof reference === 'function' || !reference.current)
        return;

      const rect = reference.current.getBoundingClientRect();
      const top = scrollY + rect.top - offset;
      scrollTo({ top, behavior: 'smooth' });
    },
    [],
  );

  return scrollToElementWithOffset;
}
