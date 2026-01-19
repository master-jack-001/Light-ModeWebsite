import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const cardsData = [
  {
    id: 1,
    title: "20+",
    label: "YEARS OF EXPERIENCE",
    description: "Create your accurate birth chart based on Vedic astrology.",
    rotation: "rotate-[-2.50deg]",
    iconRotation: "rotate-[2.50deg]",
    iconSrc: "/vidhaan-3d-icons--10--1.png",
    iconPosition: "-top-20 left-[-82px]",
    position: "top-[329px] left-[140px]",
  },
  {
    id: 2,
    title: "All\nRound",
    label: "SPIRITUAL PLATFORM",
    description: "Create your accurate birth chart based on Vedic astrology.",
    rotation: "",
    iconRotation: "",
    iconSrc: "/vidhaan-3d-icons--11--1.png",
    iconPosition: "top-[-63px] left-[-70px]",
    position: "top-[171px] left-[calc(50.00%_-_150px)]",
  },
  {
    id: 3,
    title: "2700+",
    label: "KUNDALIS GENERATED",
    description: "Create your accurate birth chart based on Vedic astrology.",
    rotation: "rotate-[4deg]",
    iconRotation: "rotate-[-4deg]",
    iconSrc: "/vidhaan-3d-icons--12--1.png",
    iconPosition: "top-[-85px] left-[150px]",
    position: "top-[331px] left-[843px]",
  },
];

export const WhyUsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-gray-5 overflow-hidden py-20">
      <div className="relative w-full max-w-[1280px] mx-auto px-4">
        <div className="relative min-h-[832px]">
          <div className="absolute top-[88px] -left-px w-full h-[1257px]">
            <div className="absolute top-[281px] left-1/2 -translate-x-1/2 w-[985px] h-[976px]">
              <div className="absolute top-[42px] left-[calc(50.00%_-_452px)] w-[890px] h-[890px] rounded-[445px] border-4 border-solid border-[#fff48e]" />
              <div className="absolute top-0 left-[calc(50.00%_-_492px)] w-[985px] h-[976px] rounded-[492.5px/488px] border-4 border-solid border-[#f7e859]" />
              <div className="absolute top-[86px] left-[calc(50.00%_-_406px)] w-[798px] h-[881px] rounded-[399px/440.5px] border-4 border-solid border-[#fff8b9]" />
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 bottom-[539px] w-full max-w-[1280px] h-[416px] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,1)_100%)]" />

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[988px] px-4">
              <p className="[font-family:'Archivo',Helvetica] font-normal text-2xl text-center leading-6">
                <span className="font-medium text-[#8b8b8b] tracking-[0] leading-[0.1px]">
                  For ages, spiritual guidance has been a source of direction in
                  life&apos;s important moments.
                  <br />
                  Today, with many influences around, finding what feels real is
                  not always easy.
                  <br />
                </span>
                <span className="font-[number:var(--heading-md-medium-font-weight)] text-[#141414] text-[length:var(--heading-md-medium-font-size)] tracking-[var(--heading-md-medium-letter-spacing)] leading-[var(--heading-md-medium-line-height)] font-heading-md-medium [font-style:var(--heading-md-medium-font-style)]">
                  Vidhaan stands for honesty, clarity, and guidance you can
                  trust.
                </span>
              </p>
            </div>

            {cardsData.map((card) => (
              <Card
                key={card.id}
                className={`absolute ${card.position} w-[299px] h-[271px] bg-gray0-white rounded-[47.2px] ${card.rotation} shadow-[0px_17.7px_35.4px_-8.85px_#0f172a2e] border-0 overflow-visible`}
              >
                <CardContent className="p-0 relative w-full h-full">
                  <div className="flex flex-col w-[251px] h-auto items-start gap-8 absolute top-[calc(50.00%_-_86px)] left-[calc(50.00%_-_126px)]">
                    <div className="flex flex-col items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                      {card.id === 2 ? (
                        <div className="relative w-fit mt-[-1.00px] [font-family:'Archivo',Helvetica] font-medium text-gray-800 text-4xl text-center tracking-[-0.50px] leading-[38px] whitespace-pre-line">
                          {card.title}
                        </div>
                      ) : (
                        <div className="self-stretch font-heading-2xl-medium font-[number:var(--heading-2xl-medium-font-weight)] text-gray-800 text-[length:var(--heading-2xl-medium-font-size)] text-center tracking-[var(--heading-2xl-medium-letter-spacing)] leading-[var(--heading-2xl-medium-line-height)] relative mt-[-1.00px] [font-style:var(--heading-2xl-medium-font-style)]">
                          {card.title}
                        </div>
                      )}
                      <div className="relative self-stretch font-label-sm font-[number:var(--label-sm-font-weight)] text-gray-800 text-[length:var(--label-sm-font-size)] text-center tracking-[var(--label-sm-letter-spacing)] leading-[var(--label-sm-line-height)] [font-style:var(--label-sm-font-style)]">
                        {card.label}
                      </div>
                    </div>
                    <div className="relative self-stretch font-text-lg-regular font-[number:var(--text-lg-regular-font-weight)] text-gray-800 text-[length:var(--text-lg-regular-font-size)] text-center tracking-[var(--text-lg-regular-letter-spacing)] leading-[var(--text-lg-regular-line-height)] [font-style:var(--text-lg-regular-font-style)]">
                      {card.description}
                    </div>
                  </div>
                  <img
                    className={`absolute ${card.iconPosition} ${card.iconRotation} object-cover ${card.id === 1 ? "w-[213px] h-[249px]" : card.id === 2 ? "w-[189px] h-[207px]" : "w-[178px] h-[197px]"}`}
                    alt="Vidhaan icons"
                    src={card.iconSrc}
                  />
                </CardContent>
              </Card>
            ))}
          </div>

          <Badge className="inline-flex items-center justify-center gap-2.5 px-6 py-4 absolute top-0 left-1/2 -translate-x-1/2 bg-[#ffffff] rounded-[32px] border-[none] shadow-shadow-md before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[32px] before:[background:linear-gradient(273deg,rgba(235,235,235,1)_0%,rgba(223,223,223,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
            <span className="relative w-fit mt-[-1.00px] font-label-xl font-[number:var(--label-xl-font-weight)] text-gray-800 text-[length:var(--label-xl-font-size)] text-center tracking-[var(--label-xl-letter-spacing)] leading-[var(--label-xl-line-height)] whitespace-nowrap [font-style:var(--label-xl-font-style)]">
              WHY US?
            </span>
          </Badge>
        </div>
      </div>
    </section>
  );
};
