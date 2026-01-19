import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const ContactUsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-gray0-white py-12">
      <div className="relative mx-auto max-w-[1056px] px-4">
        <div className="relative">
          <Card className="relative overflow-hidden rounded-[64px] bg-[#f7e859] shadow-shadow-xl border-0 shadow-[inset_98px_69px_80px_#ffcc0066,inset_-7px_-14px_90px_#ffa7554c,inset_-75px_-48px_110px_#a4133c0d]">
            <CardContent className="relative flex min-h-[463px] items-center justify-center p-8">
              <div className="absolute top-0 right-0 mt-[180px] mr-[32px] w-[368px] h-[368px] flex items-start justify-end">
                <img
                  className="w-[340px] h-[283px] object-cover"
                  alt="Vidhaan icons"
                  src="/vidhaan-3d-icons--7--1.png"
                />
              </div>

              <div className="relative z-10 flex flex-col items-center gap-8 max-w-[466px]">
                <h2 className="[font-family:'Archivo',Helvetica] font-semibold text-[#141414] text-6xl text-center tracking-[-1.08px] leading-[64px]">
                  Ready to uncover
                  <br />
                  your destiny?
                </h2>

                <Button className="px-12 py-6 h-auto bg-[#ffffff] hover:bg-[#f5f5f5] shadow-shadow-md rounded-[32px] font-heading-sm-medium font-[number:var(--heading-sm-medium-font-weight)] text-black text-[length:var(--heading-sm-medium-font-size)] tracking-[var(--heading-sm-medium-letter-spacing)] leading-[var(--heading-sm-medium-line-height)]">
                  Contact Us
                </Button>
              </div>
            </CardContent>
          </Card>

          <img
            className="absolute top-[-123px] left-[-104px] w-[451px] h-[451px] object-cover"
            alt="Vidhaan icons"
            src="/vidhaan-3d-icons--6--1.png"
          />
        </div>
      </div>
    </section>
  );
};
