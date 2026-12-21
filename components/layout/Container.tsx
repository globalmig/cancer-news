import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

/**
 * Figma 확정 시안 전 섹션에 반복되는 컨테이너 규격(--width-app-canvas: 1336px,
 * 데스크톱 좌우 여백 150px)을 공통화한다. 각 섹션은 배경을 풀블리드로 깔고
 * 내부 콘텐츠만 이 컴포넌트로 감싼다.
 */
function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-(--width-app-canvas) px-4 sm:px-8 lg:px-37.5',
        className
      )}
      {...props}
    />
  );
}

export { Container };
