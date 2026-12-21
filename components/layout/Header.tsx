import Image from 'next/image';
import Link from 'next/link';

import { Container } from './Container';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-default bg-white/95 shadow-[0px_3px_2.5px_0px_rgba(0,0,0,0.15)] backdrop-blur-sm">
      <Container className="flex h-14 items-center justify-between sm:h-16 lg:h-15.5">
        <p className="text-[11px] font-bold whitespace-nowrap text-black sm:text-small">
          암정보 신문 No.1
        </p>
        <Link
          href="/"
          aria-label="캔서뉴스 홈으로 이동"
          className="relative h-9 w-25.25 shrink-0 sm:h-11 sm:w-31 lg:h-14 lg:w-42"
        >
          <Image
            src="/images/logo-cancernews.png"
            alt="캔서뉴스"
            fill
            quality={90}
            sizes="(min-width: 1024px) 168px, (min-width: 640px) 124px, 101px"
            className="object-contain"
            priority
          />
        </Link>
        <Link
          href="https://cancernews.kr"
          target="_blank"
          rel="noreferrer"
          className="text-[11px] font-bold whitespace-nowrap text-accent underline-offset-2 hover:underline sm:text-small"
        >
          cancernews.kr
        </Link>
      </Container>
    </header>
  );
}
