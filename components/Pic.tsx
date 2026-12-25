export default function Pic({
  n,
  w,
  h,
  alt,
  eager = false,
  className,
}: {
  n: string;
  w: number;
  h: number;
  alt: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <img
      src={`/work/${n}.webp`}
      width={w}
      height={h}
      alt={alt}
      className={className}
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
