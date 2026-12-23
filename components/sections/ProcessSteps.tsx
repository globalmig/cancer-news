import Image from 'next/image';

import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/utils';

const STEPS = [
  {
    step: 'STEP 01',
    title: '담당자 등록',
    icon: '/icons/icon-step01.svg',
    iconSize: 20,
    bakedBackground: false,
  },
  {
    step: 'STEP 02',
    title: '소식·사진 보내기',
    icon: '/icons/icon-step02.svg',
    iconSize: 21,
    bakedBackground: false,
  },
  {
    step: 'STEP 03',
    title: '편집·내용 확인',
    icon: '/icons/icon-step03.svg',
    iconSize: 64,
    bakedBackground: true,
  },
  {
    step: 'STEP 04',
    title: '발행·링크 전달',
    icon: '/icons/icon-step04.svg',
    iconSize: 17,
    bakedBackground: false,
  },
];

export default function ProcessSteps() {
  return (
    <section className="border-b border-border-default bg-white py-20">
      <Container className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-8">
        {STEPS.map((item) => (
          <div
            key={item.step}
            className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left"
          >
            <span
              className={cn(
                'flex size-16 shrink-0 items-center justify-center rounded-full',
                !item.bakedBackground && 'bg-secondary-bg'
              )}
            >
              <Image
                src={item.icon}
                alt=""
                width={item.iconSize}
                height={item.iconSize}
                aria-hidden
                className={item.bakedBackground ? 'size-full' : undefined}
              />
            </span>
            <span className="flex flex-col items-center gap-0.5 sm:items-start">
              <span className="text-small font-bold tracking-[-0.02em] text-primary">
                {item.step}
              </span>
              <span className="text-h6 font-semibold text-black/70">
                {item.title}
              </span>
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}
