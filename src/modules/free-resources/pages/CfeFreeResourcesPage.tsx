"use client";
import React, { lazy, Suspense } from "react";

import HomeHero from "@/modules/home/components/home-hero";
import DeferredPopUp from "@/components/common/deferred-popup";
import LazySection from "@/components/common/lazy-section";
import CfeRoadmapDialog from "@/components/common/CfeRoadmapDialog";
import FreeResourceRoadmapCTA from "@/components/common/free-resource-roadmap-cta";
const CourseYoutubeLecture = lazy(() =>
  import("@/modules/courses/components/common/course-youtube-lecture")
);
const FreeResourceFlashCard = lazy(() =>
  import("@/modules/free-resources/components/cfe/free-resource-flash-card")
);
const FreeResourcePracticeQuestion = lazy(() =>
  import("@/modules/free-resources/components/cfe/free-resource-practice-question")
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

const FreeResources = () => {
  return (
    <>
      {/* Initial render */}
      

 <DeferredPopUp slug="cfe-free-resources" />


      <HomeHero slug="cfe-free-resources" />

      <div className="bg-[#0F3652] px-4 py-3">
        <h1 className="mx-auto max-w-5xl text-center text-sm font-bold leading-snug text-white sm:text-lg md:text-xl">
          Free CFE Resources: Roadmap, Flashcards &amp; Practice Questions
        </h1>
      </div>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CFE video learning series">
            <h2 className="text-2xl font-bold text-[#0F3652]">Master Exams Key Concepts with AIA’s Video Learning Series</h2>
            <p className="mt-3 text-[#0F3652]">Explore concise video sessions covering key CFE topics with practical, exam-focused explanations.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <CourseYoutubeLecture
            courseSlug="CFE-Free-Resources"
            title="Master Exams Key Concepts with AIA’s Video Learning Series"
            description="Explore concise video sessions by Puneet Sir covering key topics, simplified for practical clarity and exam-focused understanding."
          />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="1000px"
        rootMargin="0px 0px -50% 0px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CFE flashcards">
            <h2 className="text-2xl font-bold text-[#0F3652]">CFE Flashcards</h2>
            <p className="mt-3 text-[#0F3652]">Review concise CFE concepts with free flashcards from AIA.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <FreeResourceFlashCard />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="1100px"
        rootMargin="0px 0px -50% 0px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CFE practice questions">
            <h2 className="text-2xl font-bold text-[#0F3652]">CFE Practice Questions</h2>
            <p className="mt-3 text-[#0F3652]">Test your CFE knowledge with free practice questions and explanations.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <FreeResourcePracticeQuestion />
        </Suspense>
      </LazySection>

      <FreeResourceRoadmapCTA
        eyebrow="Free CFE Roadmap"
        title="Become CFE Certified in just"
        highlight="60 days."
        titleSuffix="Grab the Free CFE Roadmap."
        description="A practical day-wise study plan with key CFE topics, revision checkpoints and exam tips — built by AIA experts to keep your preparation on track."
        watermark="60"
        trustItems={["Instant delivery on email", "Trusted by CFE aspirants"]}
        dialog={
          <CfeRoadmapDialog
            buttonlabel="Download Now"
            buttonClassName="group bg-[#F3831C] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#D16E27] active:bg-[#AE5B1D] transition-all cursor-pointer text-base shadow-[0_12px_30px_-8px_rgba(243,131,28,0.7)] hover:-translate-y-0.5 inline-flex items-center gap-2"
          />
        }
      />

      <LazySection
        minHeight="650px"
        rootMargin="0px 0px -50% 0px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CFE distractors">
            <h2 className="text-2xl font-bold text-[#0F3652]">CFE Free Distractor - Module Wise</h2>
            <p className="mt-3 text-[#0F3652]">Use module-wise distractors to identify common mistakes and strengthen CFE preparation.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <FreeResourceDistractor
            course="CFE"
            heading="CFE Free Distractor - Module Wise"
            subHeading="Select any module to access free distractors that help you test your knowledge, identify common mistakes, improve concept clarity, and strengthen your CFE preparation."
          />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="520px"
        rootMargin="0px 0px -50% 0px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CFE achievers">
            <h2 className="text-2xl font-bold text-[#0F3652]">From Aspirants to Certified Fraud Examiners - Our Recent CFE Achievers</h2>
            <p className="mt-3 text-[#0F3652]">Meet AIA achievers who advanced their careers by earning the CFE credential.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <CourseAchivers
            slug="cfe"
            title="From Aspirants to Certified Fraud Examiners - Our Recent CFE Achievers"
            description="Meet AIA proud achievers who advance their careers by achieving the global CFE credential with structured prep and real-world expertise."
          />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CFE alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">CFE Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who prepared for the CFE certification with AIA.</p>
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
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CFE student reviews">
            <h2 className="text-2xl font-bold text-[#0F3652]">CFE Student Reviews</h2>
            <p className="mt-3 text-[#0F3652]">Read experiences from CFE students and certified professionals.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <FreeResourceReview slug="CFE" />
        </Suspense>
      </LazySection>
    </>
  );
};

export default FreeResources;
