import { StarIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonials = [
  {
    name: "Richa Sharma",
    location: "CA, Bangalore",
    rating: 4,
    text: "The consultation was clear, patient and very reassuring. I felt comfortable asking questions and actually felt guided.",
    size: "small",
  },
  {
    name: "Richa Sharma",
    location: "CA, Bangalore",
    rating: 5,
    text: "The consultation was clear, patient and very reassuring. I felt comfortable asking questions and actually felt guided. Clear explanations, no pressure, and a very calm experience overall.",
    size: "large",
  },
  {
    name: "Richa Sharma",
    location: "CA, Bangalore",
    rating: 5,
    text: "The consultation was clear, patient and very reassuring. I felt comfortable asking questions and actually felt guided.",
    size: "small",
  },
];

export const WordsOfTrustSection = (): JSX.Element => {
  return (
    <section className="w-full bg-gray0-white py-16">
      <div className="flex flex-col items-center gap-[60px] mx-auto max-w-[1056px] px-4">
        <div className="flex flex-col items-center gap-2">
          <h2 className="[font-family:'Archivo',Helvetica] font-bold text-gray-90 text-5xl tracking-[-0.77px] leading-[56px] whitespace-nowrap">
            Words Of Trust
          </h2>

          <p className="w-full max-w-[712px] [font-family:'Inter',Helvetica] font-normal text-[#4b5563] text-[26px] text-center tracking-[0] leading-[normal]">
            Real experiences from people who found clarity, peace, and results
            through authentic guidance and rituals.
          </p>
        </div>

        <div className="w-full flex items-center justify-between gap-4">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`bg-gray0-white rounded-[47.2px] overflow-hidden shadow-[0px_17.7px_35.4px_-8.85px_#0f172a2e] border-0 ${
                testimonial.size === "large" ? "w-[424px]" : "w-[299.4px]"
              }`}
            >
              <CardContent
                className={`flex flex-col items-center justify-center gap-[7.37px] p-[35.4px] ${
                  testimonial.size === "large" ? "h-[354px]" : "h-[271.37px]"
                }`}
              >
                <div
                  className={`flex flex-col items-center justify-center ${
                    testimonial.size === "large" ? "w-[354px]" : "w-[250px]"
                  }`}
                >
                  <div className="flex items-center justify-between px-0 py-2 w-full border-b border-slate-200">
                    <div className="inline-flex items-center gap-3">
                      <Avatar
                        className={`bg-[#d9d9d9] ${
                          testimonial.size === "large"
                            ? "w-[87px] h-[88px]"
                            : "w-[54px] h-[55px]"
                        }`}
                      >
                        <AvatarFallback className="bg-[#d9d9d9]" />
                      </Avatar>

                      <div className="inline-flex flex-col items-start">
                        <div
                          className={`w-fit ${
                            testimonial.size === "large"
                              ? "font-heading-xs-bold font-[number:var(--heading-xs-bold-font-weight)] text-gray-800 text-[length:var(--heading-xs-bold-font-size)] tracking-[var(--heading-xs-bold-letter-spacing)] leading-[var(--heading-xs-bold-line-height)] [font-style:var(--heading-xs-bold-font-style)]"
                              : "font-text-md-bold font-[number:var(--text-md-bold-font-weight)] text-gray-800 text-[length:var(--text-md-bold-font-size)] tracking-[var(--text-md-bold-letter-spacing)] leading-[var(--text-md-bold-line-height)] [font-style:var(--text-md-bold-font-style)]"
                          } whitespace-nowrap`}
                        >
                          {testimonial.name}
                        </div>

                        <div
                          className={`w-fit ${
                            testimonial.size === "large"
                              ? "font-text-md-regular font-[number:var(--text-md-regular-font-weight)] text-gray-60 text-[length:var(--text-md-regular-font-size)] tracking-[var(--text-md-regular-letter-spacing)] leading-[var(--text-md-regular-line-height)] [font-style:var(--text-md-regular-font-style)]"
                              : "font-text-xs-regular font-[number:var(--text-xs-regular-font-weight)] text-gray-60 text-[length:var(--text-xs-regular-font-size)] tracking-[var(--text-xs-regular-letter-spacing)] leading-[var(--text-xs-regular-line-height)] [font-style:var(--text-xs-regular-font-style)]"
                          } whitespace-nowrap`}
                        >
                          {testimonial.location}
                        </div>
                      </div>
                    </div>

                    <Badge className="inline-flex items-center justify-center gap-0.5 px-2.5 py-1 bg-success-20 rounded-[64px] overflow-hidden border-0 hover:bg-success-20">
                      <span
                        className={`w-fit ${
                          testimonial.size === "large"
                            ? "font-text-xl-semibold font-[number:var(--text-xl-semibold-font-weight)] text-success-50 text-[length:var(--text-xl-semibold-font-size)] tracking-[var(--text-xl-semibold-letter-spacing)] leading-[var(--text-xl-semibold-line-height)] [font-style:var(--text-xl-semibold-font-style)]"
                            : "font-text-xs-semibold font-[number:var(--text-xs-semibold-font-weight)] text-success-50 text-[length:var(--text-xs-semibold-font-size)] tracking-[var(--text-xs-semibold-letter-spacing)] leading-[var(--text-xs-semibold-line-height)] [font-style:var(--text-xs-semibold-font-style)]"
                        } whitespace-nowrap`}
                      >
                        {testimonial.rating}
                      </span>

                      <StarIcon
                        className={`text-success-50 fill-success-50 ${
                          testimonial.size === "large"
                            ? "w-4 h-4"
                            : "w-2.5 h-2.5"
                        }`}
                      />
                    </Badge>
                  </div>

                  <div className="flex flex-col items-start w-full">
                    <div className="flex items-center gap-2 px-0 py-3 w-full">
                      <div className="flex items-center gap-2 flex-1">
                        <p
                          className={`flex-1 ${
                            testimonial.size === "large"
                              ? "font-text-2xl-regular font-[number:var(--text-2xl-regular-font-weight)] text-gray-800 text-[length:var(--text-2xl-regular-font-size)] tracking-[var(--text-2xl-regular-letter-spacing)] leading-[var(--text-2xl-regular-line-height)] [font-style:var(--text-2xl-regular-font-style)]"
                              : "font-text-lg-regular font-[number:var(--text-lg-regular-font-weight)] text-gray-800 text-[length:var(--text-lg-regular-font-size)] tracking-[var(--text-lg-regular-letter-spacing)] leading-[var(--text-lg-regular-line-height)] [font-style:var(--text-lg-regular-font-style)]"
                          }`}
                        >
                          {testimonial.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
