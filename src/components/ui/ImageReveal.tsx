import Image, { type ImageProps } from "next/image";

type ImageRevealProps = Omit<ImageProps, "className"> & {
  aspectClass?: string;
  wrapperClassName?: string;
  imageClassName?: string;
  zoomOnHover?: boolean;
  revealOnScroll?: boolean;
};

export function ImageReveal({
  aspectClass = "aspect-[4/3]",
  wrapperClassName = "",
  imageClassName = "",
  zoomOnHover = true,
  revealOnScroll = true,
  alt,
  ...imageProps
}: ImageRevealProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#D9D2C5]/40 ${aspectClass} ${zoomOnHover ? "editorial-image-zoom" : ""
        } ${revealOnScroll ? "scroll-image-reveal" : ""} ${wrapperClassName}`}
    >
      <Image
        alt={alt}
        className={`h-full w-full object-cover ${imageClassName}`}
        {...imageProps}
      />
    </div>
  );
}
