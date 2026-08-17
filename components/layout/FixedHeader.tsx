import Image from "next/image";

const FIXED_BACKGROUND = "/assets/images/fixed-page-background.png";

/**
 * The supplied artwork contains the fixed title and profile portrait.
 * Keeping both in one layer preserves their exact reference positioning.
 */
export function FixedHeader() {
  return (
    <>
      <div className="fixed-background" aria-hidden="true">
        <Image
          src={FIXED_BACKGROUND}
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 520px) 100vw, 480px"
          className="fixed-background__artwork"
        />
      </div>

      {/* A clipped copy keeps the title and portrait above scrolling content. */}
      <div className="fixed-header" aria-hidden="true">
        <Image
          src={FIXED_BACKGROUND}
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 520px) 100vw, 480px"
          className="fixed-header__artwork"
        />
      </div>

      <h1 className="sr-only">Marketing Portfolio Webpage</h1>
    </>
  );
}
