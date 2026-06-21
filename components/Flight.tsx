"use client";

import Image from "next/image";

export default function Flight() {
  return (
    <section
      id="flight"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/flight/flight.png"
        alt="Flight"
        width={1170}
        height={2532}
        className="w-full h-auto"
        unoptimized
      />

      {/* PHOTOGRAPHY */}
      <button
        onClick={() =>
          document
            .getElementById("photography")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          left-1/2
          -translate-x-1/2
          top-[5.8%]
          w-[240px]
          h-[50px]
          rounded-full
          bg-white
          shadow-lg
          flex
          items-center
          justify-center
          text-[#C78F71]
          text-[14px]
          tracking-[2px]
          whitespace-nowrap
          font-medium
          cursor-pointer
          z-50
        "
      >
        📷 PHOTOGRAPHY →
      </button>
    </section>
  );
}