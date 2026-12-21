import { Container } from './Container';

export default function Footer() {
  return (
    <footer className="border-t border-white/70 bg-ink">
      <Container className="flex flex-col items-center gap-3 py-8 text-center sm:flex-row sm:justify-between sm:gap-4 sm:text-left lg:py-10">
        <p className="text-body font-bold text-white">캔서뉴스</p>
        <p className="text-small text-white/90">
          발행인. OOO | 등록번호. OOOOOO | 문의. OOO-OOOO-OOOO
        </p>
        <a
          href="https://cancernews.kr"
          target="_blank"
          rel="noreferrer"
          className="text-small text-white/90 underline-offset-2 hover:underline"
        >
          cancernews.kr
        </a>
      </Container>
    </footer>
  );
}
