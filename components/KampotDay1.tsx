"use client";

import Image from "next/image";

export default function KampotDay1() {
  return (
    <div
      id="kampot-day1"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/kampot/day1.png"
        alt="Kampot Day1"
        width={1170}
        height={2532}
        className="block w-full h-auto"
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
          bottom-[2%]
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
          hover:scale-105
          transition
          z-[9999]
        "
      >
        ←
      </button>

      {/* DAY 2 */}
      <button
        onClick={() =>
          document
            .getElementById("kampot-day2")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[2%]
          w-[180px]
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
          hover:scale-105
          transition
          z-[9999]
        "
      >
        ☀ DAY 2 →
      </button>

      {/* La Plantation */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=La+Plantation+Kampot+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[48.8%]
          left-[30.5%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          cursor-pointer
          hover:bg-black/5
          z-[99999]
        "
      >
        <span className="sr-only">La Plantation</span>
      </button>

      {/* SABAY BEACH */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=SABAY+BEACH+Kampot+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[59.8%]
          left-[30.1%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          cursor-pointer
          hover:bg-black/5
          z-[99999]
        "
      >
        <span className="sr-only">SABAY BEACH</span>
      </button>

      {/* Indian Royal Halal Food Restaurant-Kampot Branch */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Indian+Royal+Halal+Food+Restaurant-Kampot+Branch+Kampot+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[71.2%]
          left-[29.8%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          cursor-pointer
          hover:bg-black/5
          z-[99999]
        "
      >
        <span className="sr-only">
          Indian Royal Halal Food Restaurant
        </span>
      </button>
    </div>
  );
}