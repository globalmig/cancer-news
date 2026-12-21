import Image from 'next/image';

import { Container } from '@/components/layout/Container';

const REASONS = [
  {
    image: '/images/why-card-1.png',
    title: '암 전문 매체',
    description:
      '매체의 주 독자층은 암 환우와 보호자입니다.\n꼭 필요한 사람에게 정보가 닿습니다.',
  },
  {
    image: '/images/why-card-2.png',
    title: '언론 기사 형식',
    description: '병원 소식을 기사로 전해\n광고보다 거부감이 적습니다.',
  },
  {
    image: '/images/why-card-3.png',
    title: '병원 일손 최소화',
    description:
      '소식과 사진만 주시면 기획·작성·편집은\n저희가 직접 해드립니다.',
  },
];

export default function WhyCancerNews() {
  return (
    <section className="bg-bg-light py-12 sm:py-16 lg:py-20">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-small font-bold tracking-[0.45px] text-secondary">
            WHY CANCER NEWS
          </p>
          <h2 className="text-h3 font-bold tracking-[-0.02em] text-text-default sm:text-h2 lg:text-[43px] lg:leading-13.5">
            광고 대신 기사로,
            <br />
            환우에게 신뢰를 전합니다.
          </h2>
          <p className="text-body leading-[1.7] text-text-sub sm:text-[18px]">
            한 달동안 무료로 지원해드리고 있습니다. 결과를 확인한 뒤
            결정하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-4">
          {REASONS.map((reason) => (
            <article
              key={reason.title}
              className="flex flex-col overflow-hidden rounded-[20px] border border-border-default bg-white"
            >
              <div className="relative aspect-4/3 w-full">
                <Image
                  src={reason.image}
                  alt={reason.title}
                  fill
                  quality={90}
                  sizes="(min-width: 640px) 33vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-2 p-6">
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
