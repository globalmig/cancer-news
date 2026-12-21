import Image from 'next/image';
import Link from 'next/link';

import { Container } from './Container';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-default bg-white/95 shadow-[0px_3px_2.5px_0px_rgba(0,0,0,0.15)] backdrop-blur-sm">
      <Container className="flex h-14 items-center justify-between sm:h-16 lg:h-15.5">
        <p className="hidden text-small font-bold whitespace-nowrap text-black sm:block">
          암정보 신문 No.1
        </p>
        <Link
          href="/"
          aria-label="캔서뉴스 홈으로 이동"
          className="relative h-11 w-31 shrink-0 sm:h-12 sm:w-34 lg:h-14 lg:w-42"
        >
          <Image
            src="/images/logo-cancernews.png"
            alt="캔서뉴스"
            fill
            quality={90}
            sizes="(min-width: 1024px) 168px, (min-width: 640px) 136px, 124px"
            className="object-contain"
            priority
          />
        </Link>
        <Link
          href="https://cancernews.kr"
          target="_blank"
          rel="noreferrer"
          className="text-[11px] font-bold whitespace-nowrap text-[#02285D] underline-offset-2 hover:underline sm:text-small"
        >
          cancernews.kr
        </Link>
      </Container>
    </header>
  );
}
