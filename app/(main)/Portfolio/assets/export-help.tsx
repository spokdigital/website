"use client";

import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import SliderForm from "../../App chunks/components/SliderForm";
export default function ExpertHelp() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <SliderForm isFormOpen={isFormOpen} setIsFormOpen={setIsFormOpen} />
      <button
        onClick={() => setIsFormOpen(true)}
        className="group mt-5 relative h-12 rounded-full bg-black hover:bg-primary transition-colors duration-300 px-5 font-Synonym font-medium text-neutral-50"
      >
        <span className="relative inline-flex overflow-hidden">
          <span className="translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-130%] group-hover:skew-y-12 flex items-center gap-2">
            Get Expert Help <ArrowUpRight />
          </span>
          <span
            aria-hidden
            className="absolute translate-y-[134%] flex items-center gap-2 skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0"
          >
            Get Expert Help <ArrowUpRight />
          </span>
        </span>
      </button>
    </>
  );
}