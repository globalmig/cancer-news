'use client';

import { useEffect, useState } from 'react';

/** 일정 간격마다 0 ~ length-1 사이를 순환하는 활성 인덱스를 반환합니다. */
export function useAutoRotate(length: number, intervalMs = 2500) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (length <= 1) return;

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % length);
    }, intervalMs);

    return () => clearInterval(id);
  }, [length, intervalMs]);

  return activeIndex;
}
