import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

const faqItems = [
  {
    id: "item-1",
    question: "How do I book a pandit or pooja on Vidhaan?",
  },
  {
    id: "item-2",
    question: "Can I join the pooja online if I'm not at home or in India?",
  },
  {
    id: "item-3",
    question: "What do I need to generate my kundli?",
  },
  {
    id: "item-4",
    question: "Are Vidhaan's astrologers and pandits verified?",
  },
  {
    id: "item-5",
    question: "Is my personal and payment information secure?",
  },
];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="w-full bg-gray0-white py-20">
      <div className="flex flex-col items-center gap-[60px] mx-auto max-w-[1056px] px-4">
        <header className="flex flex-col items-center gap-2">
          <h2 className="[font-family:'Archivo',Helvetica] font-bold text-gray-90 text-5xl tracking-[-0.77px] leading-[56px] text-center">
            We&apos;re Here To Answer All Your Questions.
          </h2>

          <p className="[font-family:'Inter',Helvetica] font-normal text-[#4b5563] text-[26px] text-center tracking-[0] leading-[normal]">
            Here are some common questions about our services.
          </p>
        </header>

        <div className="w-full max-w-[1056px] bg-gray0-white rounded-[64px] shadow-shadow-2xl p-12">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className={
                  index === faqItems.length - 1
                    ? "border-b-0"
                    : "border-b-[0.81px] border-slate-400"
                }
              >
                <AccordionTrigger className="py-4 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                  <span className="text-left [font-family:'Inter',Helvetica] font-normal text-gray-90 text-[30.5px] tracking-[0] leading-[normal]">
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pb-4 text-gray-60"></div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
