type Props = {
  src: string;
  title: string;
  ratio?: string;
  className?: string;
};

export default function GameViewport({
  src,
  title,
  ratio = "4:3",
  className = "",
}: Props) {
  return (
    <div
      className={`relative w-full h-full ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <iframe
        src={src}
        title={title}
        className="absolute inset-0 w-full h-full border-0"
        allowFullScreen
      />
    </div>
  );
}
