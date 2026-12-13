"use client";
import HomeHero from "@/modules/home/components/home-hero";
import DeferredPopUp from "@/components/common/deferred-popup";
import LazySection from "@/components/common/lazy-section";
import { lazy, Suspense } from "react";

const HomeAbout = lazy(() => import("@/modules/home/components/home-about"));
const HomeContact = lazy(() => import("@/modules/home/components/home-contact"));
const HomeCourses = lazy(() => import("@/modules/home/components/home-courses"));
const HomePassout = lazy(() => import("@/modules/home/components/home-passout"));
const HomeResults = lazy(() => import("@/modules/home/components/home-results"));
const HomeAccredited = lazy(() => import("@/modules/home/components/home-accredited"));
const WhatsappCarosal = lazy(() =>
  import("@/components/common/whatsapp-carosal")
);
const HomeReview = lazy(() => import("@/modules/home/components/home-review"));
const AllYoutube = lazy(() => import("@/components/common/get-all-youtube"));
const HomeCorporatePartner = lazy(() =>
  import("@/modules/home/components/home-corporate-partner")
);
const HomePrCarousel = lazy(() => import("@/modules/home/components/home-pr-carousel"));
const HomeAlumniWork = lazy(() =>
  import("@/modules/home/components/home-alumini-work")
);
const CourseYoutubeLecture = lazy(() =>
  import("@/modules/courses/components/common/course-youtube-lecture")
);
const HomeBlogs = lazy(() => import("@/modules/home/components/home-blogs"));
const HomeFaq = lazy(() => import("@/modules/home/components/home-faq"));
const CfeRoadmapDialog = lazy(() =>
  import("@/components/common/CfeRoadmapDialog")
);
const CamsRoadmapDialog = lazy(() =>
  import("@/components/common/CamsRoadmapDialog")
);

const homeSectionProps = {
  prerender: false,
  deferUntilIdle: false,
  idleDelay: 2400,
  idleTimeout: 1200,
  rootMargin: "120px",
};

export default function Home() {
  return (
    <div className="font-sans text-gray-800">
      <DeferredPopUp slug="home" />

      <HomeHero slug="home" bottombar="true" />
      <LazySection {...homeSectionProps} prerender minHeight="400px">
        <HomeAbout />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="600px" rootMargin="0px">
        <HomeContact />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="500px">
        <HomeCourses />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="400px">
        <HomePassout />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="200px">
        <section className="bg-slate-50 border-y border-slate-200 py-10 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0F3652] mb-5 leading-snug">
              Get Access to the free CFE 60-day roadmap in your inbox.
            </h2>
            <Suspense fallback={null}>
              <CfeRoadmapDialog
                buttonlabel="Download Now"
                buttonClassName="bg-[#F3831C] text-white px-8 py-3 rounded-none font-semibold hover:bg-[#D16E27] active:bg-[#AE5B1D] transition-colors cursor-pointer text-base"
              />
            </Suspense>
          </div>
        </section>
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="500px">
        <HomeResults
          title="We Stand by Results - Actual Certificates Earned by AIA Learners"
          description="Actual certificates earned by professionals across CFE, CIA, and CAMS after structured preparation with AIA."
        />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="300px">
        <HomeAccredited />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="400px">
        <WhatsappCarosal
          course="all"
          title="Unfiltered Reflections from AIA-Trained Professionals"
          description="Heartfelt messages shared by professionals after completing their journey with AIA. Each message reflects a different experience. These reflections provide a genuine view of what preparation looks like in real situations, beyond structured testimonials"
        />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="200px">
        <section className="bg-[#0F3652] py-12 px-4 border-t border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">
              Working Full-Time + Preparing For CAMS?<br /> You need a structured study schedule.
            </h2>
            <Suspense fallback={null}>
              <CamsRoadmapDialog
                buttonlabel="Download the CAMS Roadmap"
                buttonClassName="bg-[#F3831C] text-white px-8 py-3 rounded-none font-semibold hover:bg-[#D16E27] active:bg-[#AE5B1D] transition-colors cursor-pointer text-base"
              />
            </Suspense>
          </div>
        </section>
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="400px">
        <HomeReview />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="350px">
        <AllYoutube />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="300px">
        <HomeCorporatePartner />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="300px">
        <HomePrCarousel />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="300px">
        <HomeAlumniWork />
      </LazySection>

      <LazySection {...homeSectionProps} minHeight="400px">
        <CourseYoutubeLecture
          courseSlug="home"
          title="Watch & Learn! Everything You Need to"
          highlight1="Crack the CFE, CIA & CAMS"
        />
      </LazySection>

      <LazySection {...homeSectionProps} prerender minHeight="400px">
        <HomeBlogs />
      </LazySection>

      <LazySection {...homeSectionProps} prerender minHeight="300px">
        <HomeFaq />
      </LazySection>
    </div>
  );
}
