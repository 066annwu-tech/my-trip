"use client";

import Image from "next/image";

export default function SiemReapDay3() {
  const handleClick = () => {
    document
      .getElementById("siemreap-day4")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="siemreap-day3"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/siemreap/day3.png"
        alt="Siem Reap Day3"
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

      {/* NEXT DAY */}
      <button
        onClick={handleClick}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[5%]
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
          z-50
          hover:scale-105
          transition
        "
      >
        🌅 DAY 4 →
      </button>

      {/* ===== Google Map 感應區 ===== */}

      {/* 1. Golden Temple Residence */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Golden+Temple+Residence+Siem+Reap+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[49%]
          left-[29.5%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">Golden Temple Residence</span>
      </button>

      {/* 2. Chez Ali */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Chez+Ali+Siem+Reap+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[60.5%]
          left-[29.5%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">Chez Ali</span>
      </button>
    </section>
  );
}