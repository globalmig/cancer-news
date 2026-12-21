import Image from 'next/image';

import { Container } from '@/components/layout/Container';

const STATS = [
  {
    icon: '/icons/icon-cafe.svg',
    value: '1만명',
    label: '네이버 대장암 카페',
  },
  {
    icon: '/icons/icon-talk.svg',
    value: '324명',
    label: '오픈 단체톡방',
  },
  {
    icon: '/icons/icon-share.svg',
    value: '약 300곳',
    label: '기사 공유망 (검토중)',
  },
];

export default function EmpathyNetwork() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        <div className="flex w-full flex-col gap-10 lg:max-w-127.25 lg:gap-12">
          <div className="flex flex-col gap-3">
            <p className="text-small font-bold tracking-[0.45px] text-secondary">
              ABOUT CANCER NEWS
            </p>
            <h2 className="text-h3 font-bold tracking-[-0.02em] text-text-default sm:text-h2 lg:text-[43px] lg:leading-13.5">
              암 환우와 가족이 믿고
              <br />
              찾아 읽는 암정보 신문
            </h2>
            <p className="text-body leading-[1.7] text-text-sub sm:text-[18px]">
              캔서뉴스는 <strong className="font-bold">‘암환우의 행복할 권리’</strong>를
              위해 치료·요양·돌봄 정보를 전하는 암 전문 언론입니다. 기사는
              커뮤니티와 공유망을 통해 환우·보호자에게 정보를 전달합니다.
            </p>
          </div>

          <ul className="flex flex-col gap-6 sm:flex-row sm:flex-wrap lg:flex-col lg:gap-10">
            {STATS.map((stat) => (
              <li key={stat.label} className="flex items-center gap-4">
                <span className="flex size-14.75 shrink-0 items-center justify-center rounded-full bg-secondary-bg">
                  <Image src={stat.icon} alt="" width={25} height={26} aria-hidden />
                </span>
                <span className="flex flex-col">
                  <span className="text-h5 font-bold tracking-[-0.35px] text-primary">
                    {stat.value}
                  </span>
                  <span className="text-body text-black/70">{stat.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-4/3 w-full max-w-127.25 overflow-hidden rounded-[20px] sm:aspect-16/10 lg:aspect-407/511 lg:w-101.75 lg:shrink-0">
          <Image
            src="/images/about-photo.png"
            alt="암 환우와 보호자가 함께 신문을 읽는 모습"
            fill
            quality={90}
            sizes="(min-width: 1024px) 407px, 90vw"
            className="object-cover object-bottom"
          />
        </div>
      </Container>
    </section>
  );
}
