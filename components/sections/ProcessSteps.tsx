import Image from 'next/image';

import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/utils';

const STEPS = [
  {
    step: 'STEP 01',
    title: '담당자 등록',
    icon: '/icons/icon-step01.svg',
    iconSize: 27,
    bakedBackground: false,
  },
  {
    step: 'STEP 02',
    title: '소식·사진 보내기',
    icon: '/icons/icon-step02.svg',
    iconSize: 28,
    bakedBackground: false,
  },
  {
    step: 'STEP 03',
    title: '편집·내용 확인',
    icon: '/icons/icon-step03.svg',
    iconSize: 56,
    bakedBackground: true,
  },
  {
    step: 'STEP 04',
    title: '발행·링크 전달',
    icon: '/icons/icon-step04.svg',
    iconSize: 23,
    bakedBackground: false,
  },
];

export default function ProcessSteps() {
  return (
    <section className="border-b border-border-default bg-white py-8 sm:py-10 lg:py-10">
      <Container className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-6">
        {STEPS.map((item) => (
          <div key={item.step} className="flex items-center gap-4">
            <span
              className={cn(
                'flex size-14 shrink-0 items-center justify-center rounded-full lg:size-14',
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
            <span className="flex flex-col gap-0.5">
              <span className="text-small font-bold tracking-[-0.02em] text-primary">
                {item.step}
              </span>
              <span className="text-h5 font-semibold text-black/70 sm:text-h6">
                {item.title}
              </span>
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}
