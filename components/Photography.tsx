"use client";

import Image from "next/image";

export default function Photography() {
  return (
    <section
      id="photography"
      className="relative max-w-[600px] mx-auto"
    >
      <div className="overflow-hidden rounded-3xl shadow-xl">
        <Image
          src="/images/photography/photography.png"
          alt="Photography"
          width={1170}
          height={2532}
          className="
            w-full
            h-auto
            transition-all
            duration-760
            hover:scale-116
            hover:brightness-110
          "
          unoptimized
        />
      </div>

      {/* DAY 1 */}
      <button
        onClick={() =>
          document
            .getElementById("kampot-day1")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          left-1/2
          -translate-x-1/2
          top-[5.8%]
          w-[220px]
          h-[50px]
          rounded-full
          bg-white
          shadow-lg
          flex
          items-center
          justify-center
          text-[#b98567]
          text-[14px]
          tracking-[2px]
          whitespace-nowrap
          font-medium
          cursor-pointer
          z-50
          hover:scale-120
          hover:brightness-105
          transition
        "
      >
        ☀ DAY 1 →
      </button>
    </section>
  );
}