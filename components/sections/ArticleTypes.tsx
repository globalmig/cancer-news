import Image from 'next/image';

import { Container } from '@/components/layout/Container';

const ARTICLE_TYPES = [
  {
    tag: '병원소식',
    title: '병원·시설 탐방',
    description: '병동, 재활 공간, 환자 편의시설과\n방문 방법을 소개합니다.',
    example: 'OO요양병원, 보호자 대상 병원 생활 안내\n교육 진행',
  },
  {
    tag: '의료진 인터뷰',
    title: '인터뷰·기관 소식',
    description: '의료진과 담당자 인터뷰, 신규 프로그램,\n행사와 지역사회 활동을 소개합니다.',
    example: '입원 상담에서 자주 묻는 질문,\n담당 의료진에게 듣다.',
  },
  {
    tag: '프로그램',
    title: '서비스·프로그램 소개',
    description: '식사·영양, 회복 지원 프로그램과 건강 관련\n서비스의 운영 방식과 이용 대상을 알립니다.',
    example: 'OO요양병원의 식사와 돌봄 프로그램 소개',
  },
];

export default function ArticleTypes() {
  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/article-types-bg.png"
          alt=""
          fill
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <Container className="relative flex flex-col gap-10 lg:gap-12">
        <h2 className="text-h4 font-bold tracking-[0.45px] text-text-default sm:text-h3 lg:text-[24px]">
          이런 기사로 소개해 드립니다.
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {ARTICLE_TYPES.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-4 rounded-[20px] border border-border-default bg-white p-5"
            >
              <span className="w-fit rounded-full bg-bg-light px-4 py-1.5 text-small font-medium text-primary">
                {item.tag}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-h5 font-bold text-text-default">
                  {item.title}
                </h3>
                <p className="min-h-12 text-body text-text-sub whitespace-pre-line">
                  {item.description}
                </p>
              </div>
              <hr className="border-divider-default" />
              <div className="flex flex-col gap-1">
                <p className="text-small font-bold text-text-sub">[예시]</p>
                <p className="text-small text-text-sub whitespace-pre-line">
                  {item.example}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
