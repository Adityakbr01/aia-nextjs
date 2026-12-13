"use client";
import { lazy, Suspense } from "react";
import { Link } from "@/lib/router-shim";
import CourseAboutH1 from "@/modules/courses/components/common/course-aboutH1";

const PdfJoinDialog = lazy(() => import("@/components/common/PdfForm"));

const HomeAbout = () => {
  return (
    <>
      <CourseAboutH1
        badgeText="Empowering Professionals Through Global Certifications & Structured Approach"
        heading="Training Institute for Global Certification - CFE, CIA, CAMS & CISA"
        headingLevel={1}
        description={`
<strong>Academy of Internal Audit (AIA) is a leading and trusted learning partner for professionals preparing for global certification focused on Audit, Fraud, AML, Risk, and IT Audit.</strong>
\n
We empower learners and working professionals to prepare for globally recognised certifications including CIA, CFE, CAMS and CISA through expert-led training, practical learning and structured exam preparation.
\n
Guided by industry experts with hands-on experience, our practical training ensures learners understand concepts & apply them effectively in professional scenarios. Today, AIA has expanded its reach across <strong>40+ countries</strong> within <strong>6 years of its journey</strong>, along with a <strong>99.6% success rate & high learner satisfaction</strong>, guiding professionals toward respected global certifications with confidence and clarity.
`}
        customButton={
          <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
            <Suspense fallback={null}>
              <PdfJoinDialog
                course="AIA Profile"
                buttonlabel="Download AIA Profile"
                triggerClassName="w-auto"
                buttonClassName="text-xs sm:text-sm font-semibold cursor-pointer px-4 py-2.5 sm:px-5 sm:py-2.5 bg-[#F3831C] text-white rounded-none hover:bg-[#D16E27] active:bg-[#AE5B1D] transition-colors duration-300"
              />
            </Suspense>
            <Link
              to="/about-aia" title="About AIA"
              className="text-xs sm:text-sm font-semibold cursor-pointer px-4 py-2.5 sm:px-5 sm:py-2 bg-[#F3831C] text-white rounded-none hover:bg-[#D16E27] active:bg-[#AE5B1D] transition-colors duration-300"
            >
              Know More
            </Link>
          </div>
        }
        aboutStats={[
          {
            display: "10,000+ Hours",
            title: "Expert Mentoring Sessions",
            show: "true",
          },
          { display: "99.6% Success", title: "Success Rate", show: "true" },
          {
            display: "2000+ Professionals",
            title: "Trained & Certified",
            show: "true",
          },
          { display: "40+ Countries", title: "Served", show: "true" },
        ]}
      />
    </>
  );
};

export default HomeAbout;
