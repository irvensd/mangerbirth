"use client";

import { useId, useState } from "react";

export type AccordionItem = {
  question: string;
  answer: string;
};

export function Accordion({ items }: { items: readonly AccordionItem[] }) {
  return (
    <div className="border-t border-current/15">
      {items.map((item) => (
        <AccordionRow key={item.question} item={item} />
      ))}
    </div>
  );
}

function AccordionRow({ item }: { item: AccordionItem }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="border-b border-current/15">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex min-h-11 w-full items-baseline justify-between gap-6 py-5 text-left"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="max-w-[48ch] font-sans text-base font-medium tracking-[-0.02em]">
            {item.question}
          </span>
          <span aria-hidden="true" className="shrink-0 font-sans text-lg leading-none">
            {open ? "–" : "+"}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="pb-5"
      >
        <p className="max-w-[58ch] text-sm leading-relaxed text-current/70">
          {item.answer}
        </p>
      </div>
    </div>
  );
}
