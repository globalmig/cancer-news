'use client';

import { Container } from '@/components/layout/Container';
import { useAutoRotate } from '@/hooks/useAutoRotate';
import { cn } from '@/lib/utils';

const SERVICE_ITEMS = [
  {
    number: '01',
    title: '소개기사 작성·발행',
    description: '병원 소식, 의료진 인터뷰, 돌봄 프로그램을 기사로 만듭니다.',
  },
  {
    number: '02',
    title: '네이버 1면 게재 유도',
    description: '환우·보호자가 검색할 키워드에 맞춰 기사를 설계합니다.',
  },
  {
    number: '03',
    title: '312개 신문사 공유',
    description: '발행한 기사를 제휴 신문사 네트워크에 공유합니다.',
  },
  {
    number: '04',
    title: '병원 블로그 활용',
    description: '발행된 기사를 병원 블로그에 그대로 올릴 수 있습니다.',
  },
];

export default function Service() {
  const activeIndex = useAutoRotate(SERVICE_ITEMS.length);

  return (
    <section className="bg-primary-deep py-20">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="flex max-w-86.25 flex-col gap-3">
          <p className="text-small font-bold tracking-[0.45px] text-secondary-light">
            SERVICE
          </p>
          <h2 className="text-h3 font-bold tracking-[-0.02em] text-white sm:text-h2 lg:text-[43px] lg:leading-13.5">
            캔서뉴스가{' '}
            <br className="hidden sm:block" />
            도와드립니다.
          </h2>
          <p className="text-body leading-[1.7] text-white sm:text-[18px]">
            병원은 소식만 보내주세요.{' '}
            <br className="hidden sm:block" />
            작성부터 발행까지 캔서뉴스가 진행해 드립니다.
          </p>
        </div>

        <ul className="flex w-full flex-col lg:max-w-133.25]">
          {SERVICE_ITEMS.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <li
                key={item.number}
                className={cn(
                  'flex flex-col gap-2 border-t border-white/30 py-7 pl-3 transition-colors duration-500 last:border-b sm:py-6 sm:pl-6',
                  isActive && 'border-white/80 bg-white/10'
                )}
              >
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span
                    className={cn(
                      'text-[22px] font-bold tracking-[0.7px] transition-colors duration-500 sm:text-[26px] lg:text-[30px]',
                      isActive ? 'text-white' : 'text-white/20'
                    )}
                  >
                    {item.number}
                  </span>
                  <span
                    className={cn(
                      'text-h5 font-semibold tracking-[-0.5px] transition-colors duration-500',
                      isActive ? 'text-white' : 'text-white/20'
                    )}
                  >
                    {item.title}
                  </span>
                </div>
                <p
                  className={cn(
                    'text-body tracking-[-0.15px] transition-colors duration-500',
                    isActive ? 'text-white/80' : 'text-white/20'
                  )}
                >
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
