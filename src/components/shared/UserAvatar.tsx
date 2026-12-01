import Image from "next/image";

type Props = {
  name: string;
  image?: string | null;
  size?: number;
};

export default function UserAvatar({ name, image, size = 38 }: Props) {
  if (image) {
    return (
      <Image
        src={image}
        alt={name}
        width={size}
        height={size}
        unoptimized
        className="shrink-0 rounded-full object-cover ring-2 ring-lime"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-royal font-bold text-inverse ring-2 ring-lime"
      style={{ width: size, height: size }}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}
