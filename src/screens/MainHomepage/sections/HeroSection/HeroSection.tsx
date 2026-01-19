import { ChevronDownIcon, MailIcon, PhoneIcon } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

const socialIcons = [{ src: "/instagram-2.svg", alt: "Instagram" }];

const navigationItems = [
  { label: "Home", isActive: true },
  { label: "Services", hasDropdown: true },
  { label: "Store" },
  { label: "Book Pooja" },
  { label: "Book Consultation" },
  { label: "Maa Baglamukhi" },
  { label: "About Us" },
];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-gray-5">
      <div className="flex flex-col w-full">
        <div className="w-full bg-warning-10">
          <div className="max-w-[1280px] mx-auto px-5">
            <div className="flex items-center justify-between py-2.5">
              <div className="inline-flex items-center gap-[35px]">
                <div className="inline-flex items-center gap-2">
                  <MailIcon className="w-10 h-10 text-warning-70" />
                  <span className="[font-family:'Inter',Helvetica] font-normal text-warning-70 text-base">
                    team.vidhaan@gmail.com
                  </span>
                </div>

                <div className="inline-flex items-center gap-2">
                  <PhoneIcon className="w-10 h-10 text-warning-70" />
                  <span className="[font-family:'Inter',Helvetica] font-normal text-warning-70 text-base">
                    +91 999 999 9999
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="inline-flex items-center gap-[7.74px]">
                  {socialIcons.map((icon, index) => (
                    <img
                      key={index}
                      className="w-10 h-10"
                      alt={icon.alt}
                      src={icon.src}
                    />
                  ))}

                  <div className="flex w-10 h-10 items-center justify-center gap-1 p-2.5 bg-[#ffffff] rounded-[20px]">
                    <img
                      className="w-4 h-4"
                      alt="Social icons"
                      src="/social-icons.svg"
                    />
                  </div>
                </div>

                <Button
                  variant="ghost"
                  className="bg-[#ffffff] rounded-3xl px-[15px] py-2.5 h-auto [font-family:'Inter',Helvetica] font-normal text-warning-70 text-base hover:bg-[#ffffff]/90"
                >
                  WhatsApp Us
                </Button>

                <Button
                  variant="ghost"
                  className="bg-[#ffffff] rounded-3xl px-[15px] py-2.5 h-auto [font-family:'Inter',Helvetica] font-normal text-warning-70 text-base hover:bg-[#ffffff]/90"
                >
                  Consult Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        <nav className="w-full h-20 bg-[#f7e859] border-b border-neutral-100">
          <div className="flex flex-col w-full h-20 items-center justify-center">
            <div className="max-w-[1280px] w-full px-[60px]">
              <div className="flex items-center justify-between h-20">
                <div className="inline-flex items-center gap-8">
                  <div className="inline-flex flex-col items-center justify-center gap-[3.23px]">
                    <img
                      className="w-[32.1px] h-[28.07px]"
                      alt="Yellow"
                      src="/yellow.png"
                    />

                    <div className="inline-flex items-center justify-center gap-[4.04px] pl-0 pr-[7.68px] py-0">
                      <span className="[font-family:'Times_New_Roman-Regular',Helvetica] font-normal text-black text-[14.9px]">
                        VIDHAAN
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-5">
                    {navigationItems.map((item, index) => (
                      <div
                        key={index}
                        className={`inline-flex ${
                          item.hasDropdown ? "flex-col pt-1 pb-[3px]" : ""
                        } items-center`}
                      >
                        <div className="inline-flex items-center justify-center gap-2 cursor-pointer">
                          <span
                            className={`font-text-md-semibold font-[number:var(--text-md-semibold-font-weight)] text-gray-90 text-[length:var(--text-md-semibold-font-size)] tracking-[var(--text-md-semibold-letter-spacing)] leading-[var(--text-md-semibold-line-height)] [font-style:var(--text-md-semibold-font-style)] ${
                              item.isActive ? "underline" : ""
                            }`}
                          >
                            {item.label}
                          </span>

                          {item.hasDropdown && (
                            <ChevronDownIcon className="w-5 h-5" />
                          )}
                        </div>

                        {item.hasDropdown && <div className="w-6 h-px" />}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="inline-flex items-center gap-3">
                  <Button
                    variant="ghost"
                    className="rounded-lg px-[18px] py-2.5 h-auto font-text-md-semibold font-[number:var(--text-md-semibold-font-weight)] text-gray-90 text-[length:var(--text-md-semibold-font-size)] tracking-[var(--text-md-semibold-letter-spacing)] leading-[var(--text-md-semibold-line-height)] [font-style:var(--text-md-semibold-font-style)] hover:bg-transparent"
                  >
                    Log in
                  </Button>

                  <Button className="bg-warning-60 rounded-2xl shadow-shadow-xs px-[18px] py-2.5 h-auto font-text-md-semibold font-[number:var(--text-md-semibold-font-weight)] text-[#ffffff] text-[length:var(--text-md-semibold-font-size)] tracking-[var(--text-md-semibold-letter-spacing)] leading-[var(--text-md-semibold-line-height)] [font-style:var(--text-md-semibold-font-style)] hover:bg-warning-60/90">
                    Sign up
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <div className="max-w-[1280px] mx-auto px-[112px] py-[184px]">
        <div className="w-full bg-gray0-white rounded-[64px] overflow-hidden shadow-shadow-2xl">
          <div className="flex flex-col items-center gap-8 px-[127.5px] pt-8 pb-[322px]">
            <Badge className="inline-flex items-center gap-2 px-[25px] py-2.5 bg-warning-5 rounded-3xl border-0 hover:bg-warning-5">
              <div className="relative w-[22px] h-[22px] bg-[#d9770633] rounded-[11px]">
                <div className="absolute top-[3px] left-[3px] w-4 h-4 bg-[#d9770659] rounded-lg" />
                <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 bg-[#d9770673] rounded-[5px]" />
                <div className="absolute top-[9px] left-[9px] w-1 h-1 bg-warning-60 rounded-sm" />
              </div>

              <span className="[font-family:'Inter',Helvetica] font-normal text-warning-60 text-xl">
                Over 5000+ Trusted Users
              </span>
            </Badge>

            <h1 className="font-heading-2xl-bold font-[number:var(--heading-2xl-bold-font-weight)] text-[#141414] text-[length:var(--heading-2xl-bold-font-size)] tracking-[var(--heading-2xl-bold-letter-spacing)] leading-[var(--heading-2xl-bold-line-height)] [font-style:var(--heading-2xl-bold-font-style)] text-center">
              We tell why to GenZs
              <br />
              and How to millenials
            </h1>
          </div>

          <div className="flex justify-center -mt-[278px] pb-8">
            <Button className="px-6 py-4 bg-[#f7e859] shadow-[0px_8px_16px_#0f172a05,0px_4px_8px_#0f172a08,inset_2px_4px_18px_#ffb50866,inset_-5px_-8px_18px_#ffb50940] rounded-[32px] h-auto font-heading-xs-regular font-[number:var(--heading-xs-regular-font-weight)] text-black text-[length:var(--heading-xs-regular-font-size)] tracking-[var(--heading-xs-regular-letter-spacing)] leading-[var(--heading-xs-regular-line-height)] [font-style:var(--heading-xs-regular-font-style)] hover:bg-[#f7e859]/90">
              CTA Button
            </Button>
          </div>

          <div className="absolute top-[215px] right-[112px]">
            <div className="w-[92px] h-10 bg-gray-5 rounded-[28.21px] overflow-hidden border border-dashed border-slate-300 shadow-[0px_4px_6px_-2px_#0f172a08,0px_12px_16px_-4px_#0f172a14] relative">
              <div className="absolute top-[3px] left-1 w-8 h-8 bg-[#ffffff] rounded-[28.21px]" />

              <div className="absolute top-[3px] left-1 w-8 h-8 flex items-center justify-center bg-[#f7e859] rounded-[28.21px] overflow-hidden">
                <img className="h-4 w-4" alt="Lightning" src="/lightning.svg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
