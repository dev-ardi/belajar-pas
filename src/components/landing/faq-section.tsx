import { ChevronDown, HelpCircle } from "lucide-react";
import { AnimatedContent } from "@/components/ui/animated-content";
import { LANDING_FAQS } from "@/data/landing";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 bg-chalk-canvas py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
        <AnimatedContent distance={48} duration={0.7} threshold={0.12}>
          <div className="rounded-[24px] border border-border bg-background p-6 shadow-[0_4px_16px_0_rgba(40,46,62,0.1)] sm:p-10 lg:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-4 py-1.5 text-xs font-bold text-primary">
                <HelpCircle className="size-4" aria-hidden="true" />
                FAQ
              </span>

              <h2
                id="faq-heading"
                className="mt-4 text-[26px] font-bold leading-[1.2] tracking-tight text-brand-navy sm:text-[32px] lg:text-[36px] text-balance"
              >
                Pertanyaan yang sering ditanyakan
              </h2>
            </div>

            <div className="mx-auto mt-8 max-w-[760px] divide-y divide-border rounded-[16px] border border-border bg-background">
              {LANDING_FAQS.map((item, index) => (
                <details key={item.id} open={index === 0} className="faq-item group">
                  <summary className="flex cursor-pointer items-center gap-3 px-5 py-4 text-left text-sm font-semibold text-brand-navy transition-colors duration-150 hover:bg-surface-muted/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring sm:px-6 sm:text-base">
                    <ChevronDown
                      className="faq-chevron size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{item.question}</span>
                  </summary>
                  <div className="px-5 pb-4 pl-13 text-sm leading-relaxed text-text-secondary sm:px-6 sm:pb-5 sm:pl-14">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
