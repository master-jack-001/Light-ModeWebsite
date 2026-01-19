import { ArrowRightIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const servicesData = [
  {
    id: "generate-kundali",
    type: "large",
    title: "Generate Kundali",
    description:
      "Create your accurate birth chart based on Vedic astrology. Discover planetary positions, strengths, and life patterns in seconds.",
    linkText: "Generate",
    image: "/vidhaan-3d-icons--14--2.png",
    imageClasses:
      "absolute top-[202px] left-28 w-[395px] h-[352px] object-cover",
    background:
      "radial-gradient(50% 50% at 50% 55%, rgba(255, 255, 255, 1) 0%, rgba(255, 244, 138, 1) 100%)",
    blurs: [
      {
        top: "top-[306px]",
        left: "left-[155px]",
        width: "w-[149px]",
        height: "h-[148px]",
        rounded: "rounded-[74.5px/74px]",
      },
      {
        top: "top-[325px]",
        left: "left-[319px]",
        width: "w-[147px]",
        height: "h-[147px]",
        rounded: "rounded-[73.5px]",
      },
    ],
  },
  {
    id: "book-pooja",
    type: "small",
    title: "Book  a pooja",
    description:
      "Traditional rituals performed with complete devotion and authenticity.",
    linkText: "Explore Categories",
    image: "/vidhaan-3d-icons--15--2.png",
    imageClasses:
      "absolute top-2 left-[313px] w-[194px] h-[248px] object-cover",
    blurs: [
      {
        top: "top-[141px]",
        left: "left-[313px]",
        width: "w-[108px]",
        height: "h-[95px]",
        rounded: "rounded-[54px/47.5px]",
      },
      {
        top: "top-[84px]",
        left: "left-[336px]",
        width: "w-[133px]",
        height: "h-[119px]",
        rounded: "rounded-[66.5px/59.5px]",
      },
    ],
  },
  {
    id: "book-consultation",
    type: "small",
    title: "Book  Consultation",
    description:
      "Get personalised guidance for love, career, and life from live experts.",
    linkText: "Explore Categories",
    image: "/vidhaan-3d-icons--13--2.png",
    imageClasses:
      "absolute top-2.5 left-[270px] w-[237px] h-[246px] object-cover",
    blurs: [
      {
        top: "top-[141px]",
        left: "left-[313px]",
        width: "w-[108px]",
        height: "h-[95px]",
        rounded: "rounded-[54px/47.5px]",
      },
      {
        top: "top-[84px]",
        left: "left-[336px]",
        width: "w-[133px]",
        height: "h-[119px]",
        rounded: "rounded-[66.5px/59.5px]",
      },
    ],
  },
];

export const ServicesSection = (): JSX.Element => {
  const largeCard = servicesData[0];
  const smallCards = servicesData.slice(1);

  return (
    <section className="w-full bg-gray0-white py-20">
      <div className="flex flex-col items-center gap-8 max-w-[1056px] mx-auto px-4">
        <Badge
          variant="outline"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#ffffff] rounded-[32px] border-[none] shadow-shadow-md before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[32px] before:[background:linear-gradient(273deg,rgba(235,235,235,1)_0%,rgba(223,223,223,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
        >
          <span className="font-label-xl font-[number:var(--label-xl-font-weight)] text-gray-800 text-[length:var(--label-xl-font-size)] text-center tracking-[var(--label-xl-letter-spacing)] leading-[var(--label-xl-line-height)] [font-style:var(--label-xl-font-style)]">
            SERVICES
          </span>
        </Badge>

        <div className="flex flex-col items-start gap-[26px] w-full">
          <div className="flex w-full items-center gap-[42px]">
            <Card className="w-[507px] h-[553px] rounded-[48px] overflow-hidden shadow-[0px_4px_6px_-2px_#0f172a08,0px_12px_16px_-4px_#0f172a14] border-none relative">
              <div
                className="absolute inset-0"
                style={{ background: largeCard.background }}
              >
                {largeCard.blurs.map((blur, index) => (
                  <div
                    key={`blur-large-${index}`}
                    className={`absolute ${blur.top} ${blur.left} ${blur.width} ${blur.height} bg-[#ffe600] ${blur.rounded} blur-[154.76px]`}
                  />
                ))}
              </div>

              <CardContent className="flex flex-col w-[426px] items-start gap-[30.04px] absolute top-[39px] left-[calc(50%_-_214px)] p-0">
                <h3 className="self-stretch font-heading-md-medium font-[number:var(--heading-md-medium-font-weight)] text-gray-80 text-[length:var(--heading-md-medium-font-size)] tracking-[var(--heading-md-medium-letter-spacing)] leading-[var(--heading-md-medium-line-height)] [font-style:var(--heading-md-medium-font-style)]">
                  {largeCard.title}
                </h3>

                <p className="w-[393.27px] text-gray-70 font-text-lg-regular font-[number:var(--text-lg-regular-font-weight)] text-[length:var(--text-lg-regular-font-size)] tracking-[var(--text-lg-regular-letter-spacing)] leading-[var(--text-lg-regular-line-height)] [font-style:var(--text-lg-regular-font-style)]">
                  {largeCard.description}
                </p>

                <button className="inline-flex items-center gap-[16.39px] cursor-pointer bg-transparent border-none p-0">
                  <span className="[font-family:'Inter',Helvetica] font-normal text-gray-90 text-[18.2px] tracking-[0] leading-[normal]">
                    {largeCard.linkText}
                  </span>
                  <ArrowRightIcon className="w-[16.74px] h-[16.74px]" />
                </button>
              </CardContent>

              <img
                className={largeCard.imageClasses}
                alt="Vidhaan icons"
                src={largeCard.image}
              />
            </Card>

            <div className="flex flex-col w-[507.06px] items-start gap-[41.88px]">
              {smallCards.map((card) => (
                <Card
                  key={card.id}
                  className="w-[507px] h-64 bg-gray0-white rounded-[48px] overflow-hidden border-[none] shadow-[0px_4px_6px_-2px_#0f172a08,0px_12px_16px_-4px_#0f172a14] before:content-[''] before:absolute before:inset-0 before:p-[0.91px] before:rounded-[48px] before:[background:linear-gradient(104deg,rgba(255,248,179,1)_0%,rgba(247,232,89,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none relative"
                >
                  {card.blurs.map((blur, index) => (
                    <div
                      key={`blur-${card.id}-${index}`}
                      className={`absolute ${blur.top} ${blur.left} ${blur.width} ${blur.height} bg-[#ffe600] ${blur.rounded} blur-[154.76px]`}
                    />
                  ))}

                  <CardContent className="flex flex-col w-[315px] h-44 items-start justify-between absolute top-[calc(50%_-_88px)] left-[calc(50%_-_213px)] p-0">
                    <div className="flex flex-col items-start gap-4 self-stretch w-full">
                      <h3 className="self-stretch font-heading-md-medium font-[number:var(--heading-md-medium-font-weight)] text-gray-80 text-[length:var(--heading-md-medium-font-size)] tracking-[var(--heading-md-medium-letter-spacing)] leading-[var(--heading-md-medium-line-height)] [font-style:var(--heading-md-medium-font-style)]">
                        {card.title}
                      </h3>

                      <p className="w-[315px] font-text-lg-regular font-[number:var(--text-lg-regular-font-weight)] text-gray-70 text-[length:var(--text-lg-regular-font-size)] tracking-[var(--text-lg-regular-letter-spacing)] leading-[var(--text-lg-regular-line-height)] [font-style:var(--text-lg-regular-font-style)]">
                        {card.description}
                      </p>
                    </div>

                    <button className="inline-flex items-center gap-[16.39px] cursor-pointer bg-transparent border-none p-0">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-gray-90 text-[18.2px] tracking-[0] leading-[normal]">
                        {card.linkText}
                      </span>
                      <ArrowRightIcon className="w-[16.74px] h-[16.74px]" />
                    </button>
                  </CardContent>

                  <img
                    className={card.imageClasses}
                    alt="Vidhaan icons"
                    src={card.image}
                  />
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
