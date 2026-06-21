"use client";

import Image from "next/image";

export default function AngkorDay5() {
  const handleClick = () => {
    document
      .getElementById("phnompenh-day6")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="angkor-day5"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/angkor/day5.png"
        alt="Angkor Day5"
        width={1170}
        height={2532}
        className="w-full h-auto"
        unoptimized
      />

      {/* Back to Journey */}
      <button
        onClick={() =>
          document
            .getElementById("journey")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          bottom-[5%]
          left-[8%]
          w-[70px]
          h-[42px]
          bg-white/90
          rounded-full
          shadow-lg
          flex
          items-center
          justify-center
          text-[#bc8d74]
          text-[20px]
          cursor-pointer
          z-50
          hover:scale-105
          transition
        "
      >
        ←
      </button>

      {/* PHNOM PENH */}
      <button
        onClick={handleClick}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[5%]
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
        🌃 PHNOM PENH →
      </button>

      {/* 1. Angkor Wat */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Angkor+Wat+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[53%]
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
        <span className="sr-only">Angkor Wat</span>
      </button>

      {/* 2. Larryta Bus Siem Reap Branch */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Larryta+Bus+Siem+Reap+Branch",
            "_blank"
          )
        }
        className="
          absolute
          top-[61%]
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
          Larryta Bus Siem Reap Branch
        </span>
      </button>

      {/* 3. Phnom Penh BKK1 */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Phnom+Penh+BKK1",
            "_blank"
          )
        }
        className="
          absolute
          top-[70.7%]
          left-[28%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">Phnom Penh BKK1</span>
      </button>

      {/* 4. Happy Lamb Hot Pot Restaurant Toul Kork */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Happy+Lamb+Hot+Pot+Restaurant+Toul+Kork+Phnom+Penh",
            "_blank"
          )
        }
        className="
          absolute
          top-[70.7%]
          left-[34%]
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
          Happy Lamb Hot Pot Restaurant Toul Kork
        </span>
      </button>
    </section>
  );
}