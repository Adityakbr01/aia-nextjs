"use client";
import React, { lazy, Suspense } from "react";

import HomeHero from "@/modules/home/components/home-hero";
import DeferredPopUp from "@/components/common/deferred-popup";
import LazySection from "@/components/common/lazy-section";
const CourseYoutubeLecture = lazy(() =>
  import("@/modules/courses/components/common/course-youtube-lecture")
);
const FreeResourceFlashCard = lazy(() =>
  import("@/modules/free-resources/components/cia/cia-flash-card")
);
const FreeResourcePracticeQuestion = lazy(() =>
  import("@/modules/free-resources/components/cia/cia-practice-questions")
);
const FreeResourceDistractor = lazy(() =>
  import("@/components/common/free-resource-distractor")
);
const CourseAchivers = lazy(() =>
  import("@/components/common/course-achivers")
);
const HomeAlumniWork = lazy(() =>
  import("@/modules/home/components/home-alumini-work")
);
const FreeResourceReview = lazy(() =>
  import("@/modules/free-resources/components/cfe/free-resource-review")
);

const CIAFreeResources = () => {
  return (
    <>
      {/* Initial render */}
      

<DeferredPopUp slug="cia-free-resources" />


      <HomeHero slug="cia-free-resources" />

      <div className="bg-[#0F3652] px-4 py-3">
        <h1 className="mx-auto max-w-5xl text-center text-sm font-bold leading-snug text-white sm:text-lg md:text-xl">
          Free CIA Resources: Flashcards &amp; Practice Questions
        </h1>
      </div>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA learning videos">
            <h2 className="text-2xl font-bold text-[#0F3652]">Strengthen Your Internal Audit Concepts with AIA’s Learning Videos</h2>
            <p className="mt-3 text-[#0F3652]">Learn key CIA topics through focused, exam-oriented explanations.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <CourseYoutubeLecture
            courseSlug="CIA-Free-Resources"
            title="Strengthen Your Internal Audit Concepts with AIA’s Learning Videos"
            description="Learn key CIA topics through focused sessions by Puneet Sir, designed to break down concepts clearly and help you apply them confidently in exams."
          />
        </Suspense>
      </LazySection>

      <LazySection minHeight="1000px" rootMargin="0px 0px -50% 0px" prerender={false} staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA flashcards"><h2 className="text-2xl font-bold text-[#0F3652]">CIA Flashcards</h2><p className="mt-3 text-[#0F3652]">Review concise CIA concepts with free flashcards from AIA.</p></section>}>
        <Suspense fallback={null}>
          <FreeResourceFlashCard />
        </Suspense>
      </LazySection>

      <LazySection minHeight="1100px" rootMargin="0px 0px -50% 0px" prerender={false} staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA practice questions"><h2 className="text-2xl font-bold text-[#0F3652]">CIA Practice Questions</h2><p className="mt-3 text-[#0F3652]">Test your CIA knowledge with free practice questions and explanations.</p></section>}>
        <Suspense fallback={null}>
          <FreeResourcePracticeQuestion />
        </Suspense>
      </LazySection>

      <LazySection minHeight="650px" rootMargin="0px 0px -50% 0px" prerender={false} staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA distractors"><h2 className="text-2xl font-bold text-[#0F3652]">CIA Free Distractor - Section Wise</h2><p className="mt-3 text-[#0F3652]">Use section-wise distractors to identify common mistakes and strengthen CIA preparation.</p></section>}>
        <Suspense fallback={null}>
          <FreeResourceDistractor
            course="CIA"
            heading="CIA Free Distractor - Section Wise"
            subHeading="Select any module to access free distractors that help you test your knowledge, identify common mistakes, improve concept clarity, and strengthen your CIA preparation."
          />
        </Suspense>
      </LazySection>

      <LazySection minHeight="520px" rootMargin="0px 0px -50% 0px" prerender={false} staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA achievers"><h2 className="text-2xl font-bold text-[#0F3652]">From Learners to Certified Internal Auditors – Our CIA Achievers</h2><p className="mt-3 text-[#0F3652]">Meet AIA achievers who earned the globally recognized CIA certification.</p></section>}>
        <Suspense fallback={null}>
          <CourseAchivers
            slug="cia"
            title="From Learners to Certified Internal Auditors – Our CIA Achievers"
            description="Get inspired by AIA achievers who have successfully earned the globally recognized CIA certification through focused preparation and strong conceptual understanding."
          />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">CIA Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who prepared for the CIA certification with AIA.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <HomeAlumniWork />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="420px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CIA student reviews">
            <h2 className="text-2xl font-bold text-[#0F3652]">CIA Student Reviews</h2>
            <p className="mt-3 text-[#0F3652]">Read experiences from CIA students and certified professionals.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <FreeResourceReview slug="CIA" />
        </Suspense>
      </LazySection>
    </>
  );
};

export default CIAFreeResources;
