"use client";

import { forwardRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRightIcon } from "lucide-react";
import { portfolioData, tabs, type PortfolioItem, type Tab } from "./portfolio-data";

const PortfolioCard = forwardRef<HTMLDivElement, { item: PortfolioItem }>(
  function PortfolioCard({ item }, ref) {
    return (
      <motion.div
        ref={ref}
        layout
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className={`aspect-6/4 relative overflow-hidden rounded-xl border ${item.bgColor}`}>
          <Image
            src={`/portfolio/${item.img}`}
            alt={item.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-3 flex flex-col justify-between items-stretch">
          <h3 className="font-Synonym mb-1 font-medium text-xl">{item.title}</h3>
          <p className="text-gray-700 text-sm">{item.desc}</p>

          <div className="flex flex-wrap mt-3 items-center gap-2">
            {item.tags.map((tag) => (
              <div
                key={tag}
                className="bg-gray-100 text-xs text-gray-600 px-3 py-1 rounded-full border border-gray-200"
              >
                {tag}
              </div>
            ))}
          </div>

          <div className="mt-4 mb-auto w-full">
            <a
              href={item.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-sm text-primary border border-primary/30 transition-colors duration-200 hover:bg-primary w-full px-4 py-1.5 rounded-full hover:text-white"
            >
              Visit Site <ArrowUpRightIcon className="size-5" />
            </a>
          </div>
        </div>
      </motion.div>
    );
  },
);

export default function PortfolioGrid() {
  const [activeTab, setActiveTab] = useState<Tab | null>(null);

  const filtered =
    activeTab === null
      ? portfolioData
      : portfolioData.filter((item) => item.tags.includes(activeTab));

  const allTabs = [null, ...tabs];

  return (
    <>
      {/* Sticky tab bar */}
      <div className="lg:sticky top-0 left-0 container z-50 w-full">
        <div className="overflow-x-auto rounded-xl scrollbar-hide w-full mt-6 lg:flex lg:justify-center">
          <ul className="flex w-max lg:w-auto bg-primary/20 backdrop-blur-lg shadow-xs border border-primary/20 rounded-lg lg:rounded-full">
            {allTabs.map((tab, idx) => (
              <li
                key={tab ?? "All"}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer whitespace-nowrap transition-all duration-300 px-6 py-3
                  ${idx !== allTabs.length - 1 ? "border-r" : ""}
                  ${activeTab === tab ? "bg-primary text-white" : "hover:bg-primary hover:text-white"}`}
              >
                {tab ?? "All"}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Cards */}
      <div className="container mt-16">
        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-24 font-Synonym">
            No projects in this category yet.
          </p>
        )}

        <motion.div layout className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* initial={false} keeps cards visible in the server HTML */}
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}