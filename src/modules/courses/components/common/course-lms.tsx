"use client";
import { IMAGE_PATH } from "@/api/base-url";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { Button } from "@/components/ui/button";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/lib/router-shim";

const CourseLms = ({
  courseFeatures,
  cardTitle,
  image,
  description,
  gridClass,
  bannerTitle = "FOR MORE INFORMATION",
  bannerButton,
}: any) => {
  const labels = [
    "Dedicated Support Person",
    "Updated Study Curriculum",
    "Exam-Oriented Practice Questions",
    "60+ Hours of Detailed Video Lectures",
    "Mock Tests Preparation",
    "100% Exam Registration Assistant",
    "Live Interactive Sessions with Faculty",
  ];
  const navigate = useNavigate();
  const radius = 150;
  const center = 250;
  const centerX = 250;
  const centerY = 250;
  const [angleOffset, setAngleOffset] = useState(0);
  const frameRef = useRef<any>(null);
  const lastTimeRef = useRef(performance.now());

  useEffect(() => {
    const animate = (time: any) => {
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;
      setAngleOffset((prev: any) => (prev + delta * 0.02) % 360);
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const getPosition = (angle: any) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: center + radius * Math.cos(rad),
      y: center + radius * Math.sin(rad),
    };
  };

  return (
    <>
      <div className="mt-8">
        {/* Image */}
        <img
          src={`${IMAGE_PATH}/${image}`}
          alt="LMS Image" title="LMS Image"
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Information Banner */}
        <div className="py-6 px-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-[#123653] tracking-[0.1em] sm:tracking-[0.2em] text-sm md:text-base font-semibold text-center">
            {bannerTitle}
          </p>

          {bannerButton ? (
            bannerButton
          ) : (
            <Button
              onClick={() => window.open("/contact", "_blank")}
              className="
                bg-[#F3831C] text-white
                px-6 py-2.5 rounded-none
                font-semibold
                hover:bg-[#F3831C]/90
                transition-all
            cursor-pointer
              "
            >
              Contact Us
            </Button>
          )}
        </div>
      </div>
      <section className="py-12 px-4 bg-white">
        <div className="max-w-340 mx-auto">
          <SectionHeading
            title={cardTitle}
            description={description}
            align="center"
          />
          <div className={gridClass || "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:mt-10"}>
            {courseFeatures.map((feature: any, index: any) => (
              <div
                key={index}
                className="bg-white border border-[#0F3652]/15 rounded-lg p-4 transition-all duration-200 hover:-translate-y-0.5"
                onMouseEnter={(e: any) => {
                  e.currentTarget.style.boxShadow =
                    "0 6px 20px rgba(243, 131, 28, 0.42)";
                }}
                onMouseLeave={(e: any) => {
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(243, 131, 28, 0.18)";
                }}
                style={{
                  boxShadow: "0 2px 8px rgba(243, 131, 28, 0.18)",
                }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#0F3652] text-white rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#0F3652] leading-tight">
                    {feature.title}
                  </h3>
                </div>
                <p
                  className="text-sm text-gray-700 pl-11 text-justify"
                  dangerouslySetInnerHTML={{
                    __html: feature.description,
                  }}
                >
                  {/* {feature.description} */}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CourseLms;
