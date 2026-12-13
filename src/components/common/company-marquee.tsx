"use client";
import SectionHeading from "@/components/SectionHeading/SectionHeading";

const CompanyMarquee = ({ companies }: any) => {
  if (!companies?.length) return null;

  return (
    <>
      <style>
        {`
          @keyframes companyMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-120%); }
          }
          .company-marquee {
            animation: companyMarquee 600s linear infinite;
          }
        `}
      </style>

      <div className="w-full bg-gradient-to-b from-[#0f365200]/5 via-[#0F3652]/30 to-[#0F3652]/60 py-10 md:py-20 overflow-hidden">
        <div className="p-2 md:pl-4 md:ml-12">
          <div className="px-4">
            <SectionHeading
              title="AIA Alumni Driving Impact in the"
              highlight1="World’s Top Organizations"
              description="AIA alumni contribute to high-impact roles across renowned organizations, reflecting the real-world value of our certification-led training"
              mobileCenter
            />
          </div>
        </div>
        <div className="relative flex overflow-hidden py-8">
          {[1, 2].map((loop: any) => (
            <div
              key={loop}
              className="flex company-marquee whitespace-nowrap items-center"
              aria-hidden={loop === 2}
            >
              {companies.map((c: any, i: any) => (
                <div key={`${loop}-${i}`} className="mx-12 flex items-center">
                  <img
                    src={c.src}
                    alt={c.alt}
                    title={c.alt}
                    className="h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    style={{ maxWidth: "240px" }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default CompanyMarquee;
