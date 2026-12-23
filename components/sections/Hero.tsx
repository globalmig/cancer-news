import Image from 'next/image';

import { Button } from '@/components/common/Button';
import { Container } from '@/components/layout/Container';

export default function Hero() {
  return (
    <section className="relative isolate h-[700px] overflow-hidden bg-white sm:flex sm:h-auto sm:min-h-0 sm:flex-col sm:justify-center">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-bg-mo.jpg"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[80%_20%] sm:hidden"
        />
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="hidden object-cover sm:block sm:object-[70%_center] lg:object-[center_top]"
        />
        <div className="absolute inset-0 hidden bg-linear-to-l from-white/0 from-20% to-white to-77% sm:block" />
      </div>

      <Container className="absolute inset-0 flex flex-col justify-start gap-2 py-10 sm:static sm:justify-center sm:gap-6 sm:py-20">
        <p className="text-[0.9rem] font-bold text-secondary">
          암정보 신문 No1. 캔서뉴스
        </p>

        <p className="text-body font-extrabold tracking-[-0.3px] text-primary sm:text-accent sm:text-[1.5rem] mb-2">
          전국 암요양병원 시·도별 선착순 1곳 모집
        </p>

        <h1 className="text-[2.25rem] leading-[1.15] font-black tracking-[-0.03em] text-black sm:text-[3.25rem] lg:text-[clamp(2.5rem,5.6vw,4.6875rem)] lg:tracking-[-4px]">
          <span className="text-accent">네이버 1면 </span>
          게재 유도{' '}
          <br />
          <span className="text-accent">312개</span> 신문사 공유
        </h1>

        <p className="text-body font-medium text-black sm:text-[22px] mt-5">
          암요양병원 소개기사 <strong className="font-bold">10건</strong>{' '}
          <br />
          캔서뉴스 기자가 직접 써서 발행해드려요.
        </p>

        <Button
          variant="accent"
          size="giant"
          className="mt-8 sm:mt-2 self-start text-[15px] font-medium sm:text-[19px]"
        >
          상담 신청하기
        </Button>
      </Container>
    </section>
  );
}
