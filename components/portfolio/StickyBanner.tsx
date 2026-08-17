import Image from "next/image";

export function StickyBanner() {
  return (
    <div className="sticky-banner">
      <Image
        src="/assets/projects/admire/admire-banner.png"
        alt="ADMIRE IBS Hyderabad, featuring Tanisha Agarwal as Digital Head"
        width={1896}
        height={1222}
        sizes="(max-width: 480px) calc(100vw - 56px), 358px"
        className="sticky-banner__image"
      />
    </div>
  );
}
