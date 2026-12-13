"use client";
import { useMemo, useState } from "react";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FaqSection = ({ faqs = [] }: any) => {
  const { groupedFaqs, headings } = useMemo(() => {
    const grouped: any = {};
    let currentHeading = "";

    const sortedFaqs = [...faqs].sort((a: any, b: any) =>
      String(a?.sort ?? "").localeCompare(String(b?.sort ?? "")),
    );
    sortedFaqs.forEach((faq: any) => {
      if (faq.heading && faq.heading.trim() !== "") {
        currentHeading = faq.heading;
      }

      if (!grouped[currentHeading]) {
        grouped[currentHeading] = [];
      }

      grouped[currentHeading].push(faq);
    });

    const visibleHeadings = Object.keys(grouped).filter((h: any) => h !== "");

    return {
      groupedFaqs: grouped,
      headings: visibleHeadings,
    };
  }, [faqs]);

  const defaultHeading = headings[0] || "";
  const [activeHeading, setActiveHeading] = useState(defaultHeading);
  const [hoveredHeading, setHoveredHeading] = useState<any>(null);

  const displayHeading = hoveredHeading || activeHeading || "";

  const faqList = groupedFaqs[displayHeading] || groupedFaqs[""] || [];

  if (!faqs.length) return null;

  return (
    <section className="my-18">
      <div className="mx-auto max-w-340 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-5 md:gap-12">
          <div className="md:col-span-2">
            <SectionHeading
              title="FAQ's"
              description="Quick answers to know more about AIA programs, learning format, certification support and exam preparation."
              mobileCenter
            />
            {headings.length > 0 && (
              <div className="mt-8 space-y-4">
                {headings.map((heading: any) => (
                  <div
                    key={heading}
                    onMouseEnter={() => setHoveredHeading(heading)}
                    onMouseLeave={() => setHoveredHeading(null)}
                    onClick={() => setActiveHeading(heading)}
                  >
                    <span
                      role="button"
                      tabIndex={0}
                      className={`text-md font-medium cursor-pointer transition-all duration-200 ${
                        activeHeading === heading
                          ? "text-[#F3831C] border-l-4 border-[#F3831C] pl-4"
                          : hoveredHeading === heading
                            ? "text-[#F3831C] border-l-4 border-[#F3831C]/50 pl-4"
                            : "text-[#0F3652] hover:text-[#F3831C] pl-5"
                      }`}
                      onKeyDown={(e: any) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveHeading(heading);
                        }
                      }}
                    >
                      {heading}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-3">
            {displayHeading && (
              <p className="text-[#0F3652] text-2xl font-semibold mb-6">
                {displayHeading}
              </p>
            )}

            <Accordion type="single" collapsible>
              {faqList.map((item: any) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-b border-[#F3831C]/20"
                >
                  <AccordionTrigger className="cursor-pointer text-[#0F3652] font-medium hover:no-underline hover:text-[#F3831C] text-left">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-[#0F3652] text-base whitespace-pre-line">
                      {item.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
