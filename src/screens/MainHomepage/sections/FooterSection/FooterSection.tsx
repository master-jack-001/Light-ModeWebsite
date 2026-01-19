export const FooterSection = (): JSX.Element => {
  const navigationColumns = [
    {
      links: [
        { label: "Home" },
        { label: "Services" },
        { label: "Panchang" },
        { label: "About Us" },
        { label: "Blogs" },
      ],
    },
    {
      links: [
        { label: "Terms & Conditions" },
        { label: "Privacy Policy" },
        { label: "Pricing Policy" },
        { label: "Cancellation Policy" },
        { label: "FAQs" },
      ],
    },
    {
      links: [
        { label: "Start Free Chat" },
        { label: "Book A Consultation" },
        { label: "Generate Kundali" },
        { label: "Check my horoscope" },
      ],
    },
  ];

  return (
    <footer className="relative w-full bg-gray0-white py-[50px]">
      <div className="relative mx-auto max-w-[1056px] bg-[#f0f0f0] rounded-[48px] overflow-hidden px-[60px] pt-[76px] pb-[60px]">
        <nav className="flex justify-between mb-[100px]">
          {navigationColumns.map((column, columnIndex) => (
            <div
              key={`column-${columnIndex}`}
              className="inline-flex flex-col items-start justify-center gap-4"
            >
              {column.links.map((link, linkIndex) => (
                <a
                  key={`link-${columnIndex}-${linkIndex}`}
                  href="#"
                  className="[font-family:'Inter',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal] whitespace-nowrap hover:opacity-70 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </nav>

        <div className="mb-[24px] max-w-[454px] [font-family:'Inter',Helvetica] font-medium text-[#636363] text-2xl tracking-[0] leading-[normal]">
          India&apos;s most trusted spiritual platform.
        </div>

        <div className="flex items-end justify-between">
          <div className="flex-1"></div>
          <div className="relative w-[407px] h-[121px]">
            <div className="absolute top-0 left-0 [font-family:'Inter',Helvetica] font-black text-[#bfbfbf] text-[100px] tracking-[0] leading-[normal]">
              vidhaan
            </div>
            <div className="absolute top-4 left-[197px] [font-family:'Inter',Helvetica] font-normal text-[#858585] text-xs tracking-[0] leading-[normal]">
              2026 Vidhaan. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-[50px] right-[calc(50%-528px+1056px-60px)] flex flex-col w-[120px] h-[120px] items-center justify-center gap-[4.93px] rotate-[-10.90deg]">
        <div className="relative w-[120px] h-[120px]">
          <div className="relative top-[calc(50%-49px)] left-[calc(50%-50px)] w-[100px] h-[100px]">
            <img
              className="absolute -top-2.5 left-[-13px] w-[127px] h-[127px]"
              alt="Logomark"
              src="/logomark.svg"
            />
            <img
              className="absolute h-[110.56%] top-[-5.45%] left-[calc(50%-55px)] w-[111px]"
              alt="Vidhaan s yellow"
              src="/vidhaan-s-yellow-logomark-2.svg"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
