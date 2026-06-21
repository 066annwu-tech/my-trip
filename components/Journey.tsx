"use client";

import Image from "next/image";

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/journey/journey.png"
        alt="Journey"
        width={1170}
        height={2532}
        className="w-full h-auto"
        unoptimized
      />

      {/* MY FLIGHT */}
      <button
        onClick={() =>
          document
            .getElementById("flight")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          left-1/2
          -translate-x-1/2
          top-[5.8%]
          w-[220px]
          h-[48px]
          rounded-full
          bg-white
          shadow-lg
          text-[#C78F71]
          text-[13px]
          tracking-[3px]
          font-medium
          flex
          items-center
          justify-center
          whitespace-nowrap
          z-50
          cursor-pointer
        "
      >
        ✈ MY FLIGHT →
      </button>

      {/* Kampot Day1 */}
      <button
        onClick={() =>
          document
            .getElementById("kampot-day1")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          top-[31%]
          left-[31%]
          w-[27%]
          h-[11%]
          rounded-[40px]
          bg-transparent
          z-50
          cursor-pointer
        "
      />

      {/* Siem Reap Day3 */}
      <button
        onClick={() =>
          document
            .getElementById("siemreap-day3")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          top-[49%]
          left-[31%]
          w-[27%]
          h-[11%]
          rounded-[40px]
          bg-transparent
          z-50
          cursor-pointer
        "
      />

      {/* Angkor Day5 */}
      <button
        onClick={() =>
          document
            .getElementById("angkor-day5")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          top-[67%]
          left-[32%]
          w-[27%]
          h-[11%]
          rounded-[40px]
          bg-transparent
          z-50
          cursor-pointer
        "
      />

      {/* Phnom Penh Day6 */}
      <button
        onClick={() =>
          document
            .getElementById("phnompenh-day6")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          top-[84%]
          left-[32%]
          w-[27%]
          h-[11%]
          rounded-[40px]
          bg-transparent
          z-50
          cursor-pointer
        "
      />
    </section>
  );
}