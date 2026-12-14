
interface PinkFolderProps {
  size?: number;
  className?: string;
  rotate?: number;
}

export default function PinkFolder({
  size = 80,
  className = "",
  rotate = 0,
}: PinkFolderProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size * (166 / 200),
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <span className="brand-blue-folder"><i /></span>
    </div>
  );
}
