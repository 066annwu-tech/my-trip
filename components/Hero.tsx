"use client";

import Image from "next/image";

export default function Hero() {
  const handleClick = () => {
    document
      .getElementById("journey")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/hero/hero.png"
        alt="Hero"
        width={1170}
        height={2532}
        className="w-full h-auto"
        priority
        unoptimized
      />

      {/* START THE JOURNEY */}
      <button
        onClick={handleClick}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[4%]
          w-[250px]
          h-[45px]
          bg-transparent
          z-50
          cursor-pointer
        "
      >
      </button>
    </section>
  );
}