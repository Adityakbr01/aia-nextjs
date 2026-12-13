"use client";
import React, { lazy, Suspense } from "react";

import EnrollHighlight from "@/modules/enroll/components/enroll-highlight";
import LazySection from "@/components/common/lazy-section";

const EnroolTopStudent = lazy(
  () => import("@/modules/enroll/components/enrool-top-student"),
);
const HomeAlumniWork = lazy(
  () => import("@/modules/home/components/home-alumini-work"),
);
const CourseYoutubeLecture = lazy(
  () => import("@/modules/courses/components/common/course-youtube-lecture"),
);
const HomeReview = lazy(() => import("@/modules/home/components/home-review"));
const EnrollFaq = lazy(() => import("@/modules/enroll/components/enroll-faq"));

const Enrool = () => {
  return (
    <div>
      <div className="bg-[#0F3652] px-4 py-3">
        <h1 className="mx-auto max-w-5xl text-center text-sm font-bold leading-snug text-white sm:text-lg md:text-xl">
          Enroll Now: CIA, CFE, CAMS &amp; CISA Certification Courses
        </h1>
      </div>

      {/* Initial render */}
      <EnrollHighlight />

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Recent passout students">
            <h2 className="text-2xl font-bold text-[#0F3652]">Recent Passout Students</h2>
            <p className="mt-3 text-[#0F3652]">Meet professionals who prepared for their certification with AIA.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <EnroolTopStudent />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="AIA alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">AIA Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who studied with AIA.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <HomeAlumniWork />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Course video lectures">
            <h2 className="text-2xl font-bold text-[#0F3652]">Course video lectures</h2>
            <p className="mt-3 text-[#0F3652]">Explore AIA course lessons and certification guidance.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <CourseYoutubeLecture courseSlug="enroll-now" />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="420px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Student reviews">
            <h2 className="text-2xl font-bold text-[#0F3652]">Student Reviews</h2>
            <p className="mt-3 text-[#0F3652]">Read experiences from AIA students and professionals.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <HomeReview />
        </Suspense>
      </LazySection>

      <Suspense fallback={null}>
        <EnrollFaq />
      </Suspense>
    </div>
  );
};

export default Enrool;
