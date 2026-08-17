import Image from "next/image";

const HERO_IMAGE = "/assets/images/hero-foreground.webp";

export function Hero() {
  return (
    <section
      className="hero"
      aria-labelledby="hero-description"
    >
      <Image
        src={HERO_IMAGE}
        alt="Tanisha Agarwal, MBA marketing student, with education details and a short introduction about branding and creative communication."
        width={746}
        height={1338}
        priority
        unoptimized
        sizes="(max-width: 480px) calc(100vw - 58px), 356px"
        className="hero__image"
      />
      <p id="hero-description" className="sr-only">
        Tanisha Agarwal studied at JD Birla, Kolkata from 2021 to 2024 and is studying at IBS Hyderabad from 2025 to 2027.
      </p>
    </section>
  );
}
