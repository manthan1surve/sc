"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const Hero = () => {
  const router = useRouter();

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/Systematic Chaos 2025-26 Brochure.pdf";
    a.download = "Systematic Chaos 2025-26 Brochure";
    a.target = "_blank";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="w-full z-10 flex flex-col-reverse lg:flex-row justify-between items-start lg:items-center gap-12 px-4 xl:px-0 xl:max-w-6xl mx-auto">
      
      <div className="w-fit flex flex-col justify-start items-start gap-12">
        <div className="w-fit flex flex-col justify-start items-start">
          <h1>
            <span className="text-2xl md:text-[40px] font-normal leading-[44px] md:leading-[77px]">
              Welcome to
            </span>
            <br />

            {/* MAIN TITLE */}
            <span
              className="text-secondary text-4xl md:text-[64px] font-normal leading-[44px] md:leading-[77px]
              [-webkit-text-stroke:1.5px_white]"
            >
              Systematic <br /> Chaos{" "}
            </span>

            {/* YEAR */}
            <span
              className="text-2xl md:text-[40px] font-normal leading-[44px] md:leading-[77px]
              text-white [-webkit-text-stroke:1px_#ea7e3f]"
            >
              2026.
            </span>
          </h1>

          <h3 className="text-base md:text-xl font-normal capitalize mt-4">
            Where Brilliance Meets Adventure!
          </h3>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-x-4">
          <button
            type="button"
            onClick={() => router.push("/events")}
            className="px-4 py-2 text-sm md:text-base font-normal capitalize 
            bg-white/20 backdrop-blur-md border rounded-lg border-white/20
            shadow-lg hover:bg-white/30 transition"
          >
            Explore Events
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="px-4 py-2 text-sm md:text-base font-normal capitalize 
            inline-flex items-center gap-x-2 bg-white/15 backdrop-blur-md 
            border border-white/30 shadow-lg rounded-lg hover:bg-white/30 transition"
          >
            <Image
              src="/icons/download.svg"
              alt="download"
              width={18}
              height={18}
              quality={100}
            />
            Brochure
          </button>
        </div>
      </div>

      <Image
        src="/Logo2.png"
        alt="systematic chaos logo"
        width={540}
        height={540}
        priority
        loading="eager"
        quality={100}
        className="mx-auto lg:mx-0 lg:ml-0 pl-6 px-4 lg:px-0"
      />
    </div>
  );
};

export default Hero;
