export const HowVidhaanWorksSection = (): JSX.Element => {
  const steps = [
    {
      number: "1.",
      title: "You share your details",
      icon: "/vidhaan-3d-icons--16--1.png",
      iconClass:
        "absolute top-[-50px] left-[136px] w-[178px] h-[178px] -rotate-6 object-cover",
      cardClass: "absolute top-[140px] left-[9px] w-72 h-[188px] rotate-6",
      contentClass:
        "flex flex-col w-[198px] items-start gap-4 absolute top-[calc(50.00%_-_64px)] left-[calc(50.00%_-_99px)]",
    },
    {
      number: "2.",
      title: "The guidance is prepared carefully",
      icon: "/vidhaan-3d-icons--19--1.png",
      iconClass:
        "absolute top-[-81px] left-36 w-[206px] h-[206px] object-cover",
      cardClass: "absolute top-0 left-[377px] w-[350px] h-56",
      contentClass:
        "inline-flex flex-col items-start gap-4 absolute top-[calc(50.00%_-_64px)] left-[calc(50.00%_-_143px)]",
      titleWidth: "w-[287px]",
    },
    {
      number: "3.",
      title: "You receive clear direction",
      icon: "/vidhaan-3d-icons--18--1.png",
      iconClass:
        "absolute top-[-68px] left-[139px] w-[167px] h-[167px] rotate-[4deg] object-cover",
      cardClass:
        "absolute top-[190px] left-[772px] w-[308px] h-[188px] rotate-[-4deg]",
      contentClass:
        "inline-flex flex-col items-start gap-4 absolute top-[calc(50.00%_-_63px)] left-[calc(50.00%_-_112px)]",
      titleWidth: "w-[224.03px]",
    },
  ];

  return (
    <section className="w-full bg-gray0-white py-20">
      <div className="flex flex-col items-center gap-[84px] max-w-[1086px] mx-auto px-4">
        <header className="flex flex-col items-center gap-[60px]">
          <div className="inline-flex flex-col items-center gap-2">
            <h2 className="[font-family:'Archivo',Helvetica] font-bold text-gray-90 text-5xl tracking-[-0.77px] leading-[56px] whitespace-nowrap">
              How Vidhaan Works
            </h2>

            <p className="[font-family:'Inter',Helvetica] font-normal text-[#4b5563] text-[26px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
              From guidance to remedies to rituals, everything flows naturally.
            </p>
          </div>
        </header>

        <div className="relative w-full h-[388.99px]">
          <img
            className="absolute top-[46px] left-[119px] w-[721px] h-[334px]"
            alt="Yellow line"
            src="/yellow-line.svg"
          />

          {steps.map((step, index) => (
            <div
              key={index}
              className={`${step.cardClass} rounded-[47.2px] border-[none] shadow-[0px_4px_6px_-2px_#0f172a08,0px_12px_16px_-4px_#0f172a14] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(255,251,215,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[0.74px] before:rounded-[47.2px] before:[background:linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(255,248,180,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none`}
            >
              <div className={step.contentClass}>
                <div className="self-stretch bg-[linear-gradient(180deg,rgba(142,142,142,1)_0%,rgba(203,203,203,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Archivo',Helvetica] font-bold text-transparent text-[40px] tracking-[-0.64px] leading-10 mt-[-1.00px]">
                  {step.number}
                </div>

                <h3
                  className={`${step.titleWidth || "self-stretch"} [font-family:'Archivo',Helvetica] font-medium text-gray-80 text-4xl tracking-[-0.50px] leading-9`}
                >
                  {step.title}
                </h3>
              </div>

              <img
                className={step.iconClass}
                alt="Vidhaan icons"
                src={step.icon}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
