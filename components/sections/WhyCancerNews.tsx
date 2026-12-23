import Image from 'next/image';

import { Container } from '@/components/layout/Container';

const REASONS = [
  {
    image: '/images/why-card-1.png',
    title: '암병원 탐방',
    description: '요양병원을 직접 찾아가\n시설과 치료 환경을 생생하게 전합니다.',
  },
  {
    image: '/images/why-card-2.png',
    title: '최신 암뉴스',
    description: '최신 암 치료·건강 정보를\n빠르고 정확하게 전해드립니다.',
  },
  {
    image: '/images/why-card-3.png',
    title: '환우 이야기',
    description: '환우와 보호자의 치료 경험을\n진솔하게 담아 전합니다.',
  },
];

export default function WhyCancerNews() {
  return (
    <section className="bg-bg-light py-20">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-small font-bold tracking-[0.45px] text-secondary">
            WHY CANCER NEWS
          </p>
          <h2 className="text-h3 font-bold tracking-[-0.02em] text-text-default sm:text-h2 lg:text-[43px] lg:leading-13.5">
            광고 대신 기사로,{' '}
            <br className="hidden sm:block" />
            환우에게 신뢰를 전합니다.
          </h2>
          <p className="text-body leading-[1.7] text-text-sub sm:text-[18px]">
            첫 계약시 기사 3건을 무료로 추가 작성해 드립니다. 결과를 확인한 뒤 결정하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-4">
          {REASONS.map((reason) => (
            <article
              key={reason.title}
              className="group flex flex-col overflow-hidden rounded-[14px] border border-border-default bg-white sm:rounded-[20px]"
            >
              <div className="relative aspect-16/9 w-full overflow-hidden sm:aspect-4/3">
                <Image
                  src={reason.image}
                  alt={reason.title}
                  fill
                  quality={90}
                  sizes="(min-width: 640px) 33vw, 90vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col gap-2 p-5 sm:p-6">
                <h3 className="text-h5 font-bold text-text-default">
                  {reason.title}
                </h3>
                <p className="text-body whitespace-pre-line text-text-sub">
                  {reason.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
