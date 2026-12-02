type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  /** 링크를 열 때(일반 클릭, 휠 클릭) 호출됩니다. */
  onOpen: () => void;
};

export default function LinkCard({ title, url, count, onOpen }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOpen}
      onAuxClick={(e) => {
        if (e.button === 1) onOpen(); // 마우스 휠 클릭으로 새 탭에서 열 때
      }}
      className="relative flex min-h-16 w-full items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-16 py-4 text-[15px] font-semibold tracking-[-0.01em] shadow-[0_6px_24px_-10px_rgba(130,72,40,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_10px_28px_-10px_rgba(130,72,40,0.32)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="text-center">{title}</span>
      <span className="absolute right-5 text-xs font-medium tabular-nums text-muted">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
