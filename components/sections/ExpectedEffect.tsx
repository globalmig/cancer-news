'use client';

import Image from 'next/image';

import { Container } from '@/components/layout/Container';
import { useAutoRotate } from '@/hooks/useAutoRotate';
import { cn } from '@/lib/utils';

const EFFECTS = [
  {
    number: '01',
    title: '검색 노출 기회 확대',
    description: '네이버 1면에 병원 기사가 보일 기회가 커집니다.',
  },
  {
    number: '02',
    title: '환우·보호자 신뢰 상승',
    description: '언론에 소개된 병원이라는 인상을 줍니다.',
  },
  {
    number: '03',
    title: '입원 상담에 활용',
    description: '기사 링크를 상담 자료로 바로 보여 줄 수 있습니다.',
  },
  {
    number: '04',
    title: '홍보 콘텐츠 확보',
    description: '블로그·홈페이지에 쓸 글이 쌓입니다.',
  },
];

export default function ExpectedEffect() {
  const activeIndex = useAutoRotate(EFFECTS.length);

  return (
    <section className="bg-white py-20">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-small font-bold tracking-[0.45px] text-secondary">
            EXPECTED EFFECT
          </p>
          <h2 className="text-h3 font-bold tracking-[-0.02em] text-text-default sm:text-h2 lg:text-[43px] lg:leading-13.5">
            원장님 병원에{' '}
            <br className="hidden sm:block" />
            이러한 변화가 생깁니다.
          </h2>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <ul className="flex w-full flex-col lg:max-w-121">
            {EFFECTS.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <li
                  key={item.number}
                  className={cn(
                    'flex flex-col gap-2 border-t border-secondary/30 py-7 pl-3 transition-colors duration-500 last:border-b sm:py-6 sm:pl-6',
                    isActive && 'bg-secondary-bg/50'
                  )}
                >
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span
                      className={cn(
                        'text-[22px] font-bold tracking-[0.7px] transition-colors duration-500 sm:text-[26px] lg:text-[30px]',
                        isActive ? 'text-secondary' : 'text-secondary/20'
                      )}
                    >
                      {item.number}
                    </span>
                    <span className="text-h5 font-semibold text-primary">
                      {item.title}
                    </span>
                  </div>
                  <p
                    className={cn(
                      'text-body tracking-[-0.15px] transition-colors duration-500',
                      isActive ? 'text-text-sub' : 'text-text-sub/20'
                    )}
                  >
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="relative aspect-4/3 w-full overflow-hidden rounded-[14px] sm:aspect-16/10 sm:rounded-[20px] lg:aspect-462/608 lg:w-115.5 lg:shrink-0">
            <Image
              src="/images/expected-effect.jpg"
              alt="의료진과 환자가 상담하는 모습"
              fill
              quality={90}
              sizes="(min-width: 1024px) 462px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
