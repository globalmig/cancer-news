import Image from 'next/image';

import { Button } from '@/components/common/Button';
import { buttonVariants } from '@/components/common/button-variants';
import { CheckBox } from '@/components/common/CheckBox';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from '@/components/common/Dialog';
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
  DropdownValue,
} from '@/components/common/Dropdown';
import { Input } from '@/components/common/Input';
import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/utils';

const REGIONS = [
  '서울',
  '부산',
  '대구',
  '인천',
  '광주',
  '대전',
  '울산',
  '세종',
  '경기',
  '강원',
  '충북',
  '충남',
  '전북',
  '전남',
  '경북',
  '경남',
  '제주',
];

export default function ContactForm() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/contact-bg.png"
          alt=""
          fill
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary-deep/80" />
      </div>

      <Container className="flex flex-col gap-12 py-14 sm:py-20 lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:py-25">
        <div className="flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="text-small font-bold tracking-[0.45px] text-secondary-light">
                CONTACT US
              </p>
              <h2 className="text-h3 font-bold tracking-[-0.02em] text-white sm:text-h2 lg:text-[43px] lg:leading-13.5">
                지금 상담 신청하세요.
              </h2>
            </div>
            <p className="text-body leading-[1.7] text-white sm:text-[17px]">
              시·도별 2곳이 차면 마감됩니다.
              <br />
              상담 신청을 남겨 주시면 바로 연락드리겠습니다.
            </p>
          </div>

          <div className="w-full max-w-95.25 overflow-hidden rounded-[15px] border border-white/20 bg-white shadow-[0px_0px_2.5px_0px_rgba(69,104,137,0.2)]">
            <div className="flex flex-col items-center gap-1 bg-accent-bg px-6 py-7">
              <p className="text-h4 font-bold text-accent">첫 1개월 0원</p>
              <p className="text-body font-bold text-text-sub line-through">
                월 200,000원
              </p>
            </div>
            <hr className="border-divider-default" />
            <ul className="list-disc px-10 py-6 text-[19px] font-medium tracking-[-0.2px] text-text-sub">
              <li>1개월 이후 월 200,000원</li>
              <li>기사 추가 의뢰 시 건당 10,000원 별도</li>
            </ul>
          </div>
        </div>

        <form className="flex w-full flex-col gap-5 rounded-[20px] bg-white px-6 py-8 shadow-[0px_0px_2.5px_0px_rgba(69,104,137,0.2)] sm:px-8 lg:w-129.25 lg:shrink-0 lg:py-10">
          <div className="flex flex-col gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-body font-semibold text-black">
                병원명
              </span>
              <Input
                name="hospitalName"
                size="large"
                placeholder="병원명을 입력해 주세요"
                required
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-body font-semibold text-black">
                담당자명
              </span>
              <Input
                name="managerName"
                size="large"
                placeholder="담당자명을 입력해 주세요"
                required
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-body font-semibold text-black">
                연락처
              </span>
              <Input
                name="phone"
                type="tel"
                size="large"
                placeholder="010-0000-0000"
                required
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="text-body font-semibold text-black">
                지역
              </span>
              <Dropdown name="region" required>
                <DropdownTrigger className="h-12 w-full">
                  <DropdownValue placeholder="시·도를 선택해 주세요" />
                </DropdownTrigger>
                <DropdownContent>
                  {REGIONS.map((region) => (
                    <DropdownItem key={region} value={region}>
                      {region}
                    </DropdownItem>
                  ))}
                </DropdownContent>
              </Dropdown>
            </div>

            <div className="flex items-center justify-between">
              <CheckBox
                name="privacyConsent"
                required
                label={
                  <span className="text-small font-bold text-black">
                    개인정보 수집 및 이용 동의
                  </span>
                }
              />
              <Dialog>
                <DialogTrigger className="text-small text-black/80 underline">
                  자세히보기
                </DialogTrigger>
                <DialogContent className="relative w-full max-w-120">
                  <DialogClose
                    aria-label="닫기"
                    className="absolute top-6 right-6 flex size-7 shrink-0 cursor-pointer items-center justify-center text-h4 leading-none text-text-sub"
                  >
                    <span aria-hidden>&times;</span>
                  </DialogClose>
                  <DialogHeader title="개인정보 수집 및 이용 동의" />
                  <DialogBody className="flex max-h-[50vh] flex-col gap-5 overflow-y-auto text-small leading-[1.7] text-text-sub">
                    <section className="flex flex-col gap-1">
                      <h3 className="text-body font-bold text-black">
                        1. 수집 항목
                      </h3>
                      <p>병원명, 담당자명, 연락처, 희망 지역(시·도)</p>
                    </section>
                    <section className="flex flex-col gap-1">
                      <h3 className="text-body font-bold text-black">
                        2. 수집 및 이용 목적
                      </h3>
                      <p>
                        캔서뉴스 &apos;한 달 0원&apos; 캠페인 참여 신청 접수
                        및 상담, 시·도별 참여 가능 여부(선점 현황) 확인,
                        상담원 배정 및 유선·문자 안내
                      </p>
                    </section>
                    <section className="flex flex-col gap-1">
                      <h3 className="text-body font-bold text-black">
                        3. 보유 및 이용 기간
                      </h3>
                      <p>
                        수집일로부터 상담 종료 후 6개월간 보관하며, 관계
                        법령에서 별도로 정한 경우 해당 기간 동안 보관합니다.
                      </p>
                    </section>
                    <section className="flex flex-col gap-1">
                      <h3 className="text-body font-bold text-black">
                        4. 동의 거부 권리 및 불이익
                      </h3>
                      <p>
                        이용자는 개인정보 수집·이용에 대한 동의를 거부할
                        권리가 있습니다. 다만 동의를 거부할 경우 캠페인
                        참여 신청 및 상담 진행이 불가능합니다.
                      </p>
                    </section>
                  </DialogBody>
                  <DialogFooter>
                    <DialogClose
                      className={cn(
                        buttonVariants({ variant: 'accent', size: 'large' }),
                        'w-full'
                      )}
                    >
                      확인
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Button
            type="submit"
            variant="accent"
            size="giant"
            className="w-full text-[15px]"
            rightIcon={<span aria-hidden>→</span>}
          >
            신청하기
          </Button>
        </form>
      </Container>
    </section>
  );
}
