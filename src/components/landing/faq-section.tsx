import { ChevronDown } from "lucide-react";
import { LANDING_FAQS } from "@/data/landing";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-border bg-surface-muted py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[760px] px-5 sm:px-8">
        <div className="max-w-xl">
          <h2
            id="faq-heading"
            className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl text-balance"
          >
            Pertanyaan yang sering diajukan
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-text-secondary">
            Hal-hal penting yang perlu kamu tahu sebelum memulai kuis BelajarPas.
          </p>
        </div>

        <div className="mt-8 divide-y divide-border rounded-[16px] border border-border bg-background">
          {LANDING_FAQS.map((item, index) => (
            <details key={item.id} open={index === 0} className="faq-item group">
              <summary className="flex cursor-pointer items-center gap-3 px-5 py-4 text-left text-base font-semibold text-brand-navy transition-colors duration-150 hover:bg-surface-muted/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring sm:px-6 sm:py-5">
                <ChevronDown
                  className="faq-chevron size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{item.question}</span>
              </summary>
              <div className="px-5 pb-5 pl-13 text-sm leading-relaxed text-text-secondary sm:px-6 sm:pb-6 sm:pl-14 sm:text-[15px]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
