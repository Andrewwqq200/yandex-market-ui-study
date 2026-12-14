"use client";

import { PinIcon } from "@/components/icons";
import { useState } from "react";

const sections = [72, 48, 64, 88, 96, 52, 70, 80, 60, 76, 68];

export function DepartmentBar() {
  const [active, setActive] = useState(0);

  return (
    <nav aria-label="Отделы" className="w-full min-w-0 border-b border-line bg-white">
      <div className="mx-auto flex w-full min-w-0 max-w-[1440px] items-center gap-1 overflow-x-auto px-4 py-3 sm:px-6 lg:px-10">
        {sections.map((width, index) => (
          <button
            key={width}
            type="button"
            aria-label={`Раздел ${index + 1}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="grid h-8 shrink-0 place-items-center rounded-lg px-2"
          >
            <span aria-hidden="true" className={`block h-3 rounded-full ${active === index ? "bg-foreground/25" : "bg-foreground/10"}`} style={{ width }} />
          </button>
        ))}
        <span aria-hidden="true" className="mx-2 h-4 w-px shrink-0 bg-line" />
        <span aria-hidden="true" className="block h-3 w-36 shrink-0 rounded-full bg-foreground/10" />
        <span aria-hidden="true" className="block h-3 w-40 shrink-0 rounded-full bg-foreground/10" />
        <span className="ml-1 flex shrink-0 items-center gap-2 pr-2">
          <PinIcon className="h-4 w-4 text-muted" />
          <span aria-hidden="true" className="block h-3 w-28 rounded-full bg-foreground/10" />
          <span className="sr-only">Город</span>
        </span>
      </div>
    </nav>
  );
}
