"use client";

import Image from "next/image";

export default function PhnomPenhDay7() {
  return (
    <section
      id="phnompenh-day7"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/phnompenh/day7.png"
        alt="Phnom Penh Day7"
        width={1170}
        height={2532}
        className="w-full h-auto"
        unoptimized
      />

      {/* BACK TO HOME */}
      <button
        onClick={() =>
          document
            .getElementById("hero")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[5.5%]
          w-[220px]
          h-[42px]
          bg-white/90
          rounded-full
          shadow-lg
          flex
          items-center
          justify-center
          text-[13px]
          tracking-[3px]
          text-[#bc8d74]
          font-medium
          whitespace-nowrap
          cursor-pointer
          z-50
          hover:scale-105
          transition
        "
      >
        ↑ BACK TO HOME
      </button>

      {/* Techo International Airport */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Techo+International+Airport+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[41%]
          left-[29%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">
          Techo International Airport
        </span>
      </button>
    </section>
  );
}