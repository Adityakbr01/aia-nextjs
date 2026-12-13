"use client";
import React, { lazy, Suspense } from "react";
import DeferredPopUp from "@/components/common/deferred-popup";
import HomeHero from "@/modules/home/components/home-hero";
import CamsRoadmapDialog from "@/components/common/CamsRoadmapDialog";
import FreeResourceRoadmapCTA from "@/components/common/free-resource-roadmap-cta";
import LazySection from "@/components/common/lazy-section";

const CourseYoutubeLecture = lazy(() =>
  import("@/modules/courses/components/common/course-youtube-lecture")
);
const FreeResourceFlashCard = lazy(() =>
  import("@/modules/free-resources/components/cams/cams-flash-card")
);
const FreeResourcePracticeQuestion = lazy(() =>
  import("@/modules/free-resources/components/cams/cams-practice-questions")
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

const CAMSFreeResources = () => {
  return (
    <>
      {/* Initial render */}
      

<DeferredPopUp slug="cams-free-resources" />


      <HomeHero slug="cams-free-resources" />

      <div className="bg-[#0F3652] px-4 py-3">
        <h1 className="mx-auto max-w-5xl text-center text-sm font-bold leading-snug text-white sm:text-lg md:text-xl">
          Free CAMS Resources: Flashcards &amp; Practice Questions
        </h1>
      </div>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS learning videos">
            <h2 className="text-2xl font-bold text-[#0F3652]">Deep Dive into CAMS Concepts with AIA’s Expert Video sessions</h2>
            <p className="mt-3 text-[#0F3652]">Go through practical videos covering important CAMS topics and regulations.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <CourseYoutubeLecture
            courseSlug="CAMS-Free-Resources"
            title="Deep Dive into CAMS Concepts with AIA’s Expert Video sessions"
            description="Go through short and practical videos by Puneet Sir covering important CAMS topics, making complex regulations easier to understand and revise."
          />
        </Suspense>
      </LazySection>

      <LazySection minHeight="1000px" rootMargin="0px 0px -50% 0px" prerender={false} staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS flashcards"><h2 className="text-2xl font-bold text-[#0F3652]">CAMS Flashcards</h2><p className="mt-3 text-[#0F3652]">Review concise CAMS concepts with free flashcards from AIA.</p></section>}>
        <Suspense fallback={null}>
          <FreeResourceFlashCard />
        </Suspense>
      </LazySection>

      <LazySection minHeight="1100px" rootMargin="0px 0px -50% 0px" prerender={false} staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS practice questions"><h2 className="text-2xl font-bold text-[#0F3652]">CAMS Practice Questions</h2><p className="mt-3 text-[#0F3652]">Test your CAMS knowledge with free practice questions and explanations.</p></section>}>
        <Suspense fallback={null}>
          <FreeResourcePracticeQuestion />
        </Suspense>
      </LazySection>

      <FreeResourceRoadmapCTA
        eyebrow="Free CAMS Roadmap"
        title="Follow the Free CAMS Step-by-Step Roadmap and clear your CAMS exam in just"
        highlight="45 days!"
        description="A practical day-wise study plan with key CAMS topics, revision checkpoints and exam tips — built by AIA experts to keep your preparation on track."
        watermark="45"
        trustItems={["Instant delivery on email", "Trusted by CAMS aspirants"]}
        dialog={
          <CamsRoadmapDialog
            buttonlabel="Download Now"
            buttonClassName="group bg-[#F3831C] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#D16E27] active:bg-[#AE5B1D] transition-all cursor-pointer text-base shadow-[0_12px_30px_-8px_rgba(243,131,28,0.7)] hover:-translate-y-0.5 inline-flex items-center gap-2"
          />
        }
      />

      <LazySection minHeight="520px" rootMargin="0px 0px -50% 0px" prerender={false} staticFallback={<section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS achievers"><h2 className="text-2xl font-bold text-[#0F3652]">From Learners to Certified AML Experts – Our CAMS Achievers</h2><p className="mt-3 text-[#0F3652]">Meet AIA achievers who earned the globally recognized CAMS certification.</p></section>}>
        <Suspense fallback={null}>
          <CourseAchivers
            slug="cams"
            title="From Learners to Certified AML Experts – Our CAMS Achievers"
            description="Discover AIA achievers who have earned the globally recognized CAMS certification with the right guidance, practical knowledge, and structured preparation."
          />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">CAMS Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who prepared for the CAMS certification with AIA.</p>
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
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="CAMS student reviews">
            <h2 className="text-2xl font-bold text-[#0F3652]">CAMS Student Reviews</h2>
            <p className="mt-3 text-[#0F3652]">Read experiences from CAMS students and certified professionals.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <FreeResourceReview slug="CAMS" />
        </Suspense>
      </LazySection>
    </>
  );
};

export default CAMSFreeResources;
