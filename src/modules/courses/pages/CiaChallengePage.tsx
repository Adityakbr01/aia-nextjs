"use client";
import React, { lazy, Suspense } from "react";

import LazySection from "@/components/common/lazy-section";
import DeferredCopy from "@/components/common/deferred-copy";
import { ssrLazy } from "@/lib/ssrLazy";
import HomeHero from "@/modules/home/components/home-hero";
import CiaAbout from "@/modules/courses/components/cia-challenge/cia-about";
import BannerLogos from "@/modules/courses/components/common/banner-logos";
import { CIA_REVIEW_SLUGS } from "@/api/testimonials";

const CourseTopStudent = lazy(
  () => import("@/modules/courses/components/common/course-top-student"),
);
const CiaCourseCurriculum = lazy(
  () => import("@/modules/courses/components/cia-challenge/cia-cource-curriculam"),
);
const CourseResult = lazy(
  () => import("@/modules/courses/components/common/course-result"),
);
const CiaJourney = lazy(
  () => import("@/modules/courses/components/cia-challenge/cia-journey"),
);
const CiaWhyAia = lazy(
  () => import("@/modules/courses/components/cia-challenge/cia-why-aia"),
);
const WhatsappCarosal = lazy(
  () => import("@/components/common/whatsapp-carosal"),
);
const CiaHighlight = lazy(
  () => import("@/modules/courses/components/cia-challenge/cia-highlight"),
);
const CourseMap = ssrLazy(() => import("@/modules/courses/components/common/course-map"));
const CourseReview = lazy(() => import("@/components/common/course-review"));
const CourseYoutube = lazy(
  () => import("@/modules/courses/components/common/course-youtube"),
);
const Pdf = lazy(
  () => import("@/components/common/pdf"),
);
const CourseYoutubeLecture = lazy(
  () => import("@/modules/courses/components/common/course-youtube-lecture"),
);
const CiaCourseLms = lazy(
  () => import("@/modules/courses/components/cia-challenge/cia-course-lms"),
);
const CiaUnique = lazy(
  () => import("@/modules/courses/components/cia-challenge/cia-unique"),
);
const CourseAchivers = lazy(
  () => import("@/components/common/course-achivers"),
);
const CourseBlog = lazy(
  () => import("@/modules/courses/components/common/course-blog"),
);
const CamsConnection = lazy(
  () => import("@/modules/courses/components/cams/cams-connection"),
);
const HomeAlumniWork = lazy(
  () => import("@/modules/home/components/home-alumini-work"),
);
const CourseEnquiryForm = lazy(
  () => import("@/modules/courses/components/common/course-enquiry-form"),
);
const CourseEnquiryPopup = lazy(
  () => import("@/components/common/course-enquiry-popup"),
);
const CiaFaq = lazy(() => import("@/modules/courses/components/cia-challenge/cia-faq"));

const CIAChallenge = () => {
  return (
    <div>
      {/* Initial load */}
      <Suspense fallback={null}>
        <CourseEnquiryPopup course="CIAC" />
      </Suspense>
      <HomeHero slug="cia-challenge-curriculum" />
      <BannerLogos />
      <CiaAbout />

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Meet our Latest CIA Challenge Achievers" description="Meet AIA-trained professionals who successfully earned their CIA Challenge credential through structured preparation." />}>
        <CourseTopStudent
          courseSlug="ciac"
          needPrefix="false"
          title="We Stand by Results"
          subtitle="Meet our Latest CIA Challenge Achievers"
        />
      </LazySection>

      <LazySection minHeight={650}>
        <CiaCourseCurriculum />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CIA Challenge Exam Results by AIA Professionals" description="Explore real CIA Challenge exam achievements from AIA professionals." />}>
        <CourseResult
          course="CIAC"
          queryKey="cia-challenge-certificates"
          title={"CIA Challenge Exam Results<br className='hidden md:inline' /> by AIA Professionals"}
          description="Actual score results of professionals who cleared the CIA Challenge Exam through AIA’s structured, exam-focused preparation."
        />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="The CIA Challenge certification journey" description="Follow a structured path to prepare for the CIA Challenge exam with AIA." />}>
        <CiaJourney />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="Why choose AIA for CIA Challenge preparation?" description="Build practical internal audit knowledge with structured CIA Challenge preparation and expert guidance." />}>
        <CiaWhyAia />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Unfiltered Reflections from AIA-Trained Professionals" description="Read reflections shared by professionals after completing their CIA Challenge journey with AIA." />}>
        <WhatsappCarosal
          title="Unfiltered Reflections from AIA-Trained Professionals"
          description="Heartfelt messages shared by professionals after completing their journey with AIA. Each message reflects a different experience. These reflections provide a genuine view of what preparation looks like in real situations, beyond structured testimonials"
          course="CIAC"
        />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CIA Challenge course highlights" description="Explore the features and support included in AIA’s CIA Challenge course." />}>
        <CiaHighlight />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CIA Challenge course locations" description="Find AIA CIA Challenge training and support locations." />}>
        <CourseMap courseCode="CIAC" />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CIA Challenge student reviews" description="Read experiences from AIA learners preparing for the CIA Challenge exam." />}>
        <CourseReview slugs={CIA_REVIEW_SLUGS} title="300+ Professional Experiences Shared" />
      </LazySection>

      <LazySection minHeight={480} prerender={false} staticFallback={<DeferredCopy title="Hear from Our Recently Qualified Professionals on YouTube" description="Watch CIA Challenge professionals share exam strategies and career insights." />}>
        <CourseYoutube
          courseSlug="ciac"
          title="Hear from Our Recently Qualified Professionals on YouTube"
          description="Watch AIA-trained professionals share their CIA journey, exam strategies, and career insights in exclusive interviews with Puneet Sir on YouTube."
        />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CIA Challenge study resources" description="Access AIA study resources to support your CIA Challenge preparation." />}>
        <Pdf brochureTitle="Academy of Internal Audit – CIA Challenge Course Brochure" />
      </LazySection>


      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Master CIA Concepts with AIA’s Video Learning Series" description="Explore concise video sessions covering key CIA Challenge topics." />}>
        <CourseYoutubeLecture
          courseSlug="cia-challenge-curriculum"
          title="Master CIA Concepts with AIA’s Video Learning Series"
          description="Explore concise video sessions by Puneet Sir covering key CIA topics, simplified for practical clarity and exam-focused understanding."
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Join AIA CIA Challenge LMS" description="Online training and certification course support for CIA Challenge learners." />}>
        <CiaCourseLms image="lms_CIAC.webp" />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="AIA CIA Challenge course benefits" description="See how AIA supports learners preparing for the CIA Challenge exam." />}>
        <CiaUnique />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Meet the Professionals Who Earned Their CIA Credential" description="Meet AIA achievers who advanced their careers by earning the CIA credential." />}>
        <CourseAchivers
          slug="ciac"
          title="Meet the Professionals Who Earned Their CIA Credential"
          description="Meet AIA proud achievers who advance their careers by achieving the global CIA credential with structured prep and real-world expertise."
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Expert articles, exam tips, and real-world insights for CIA Challenge aspirants." />}>
        <CourseBlog
          course="CIAC"
          title="Expert articles, exam tips, and real-world insights for CIA Challenge aspirants."
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="The Right Certification Starts With The Right Choice" description="Find the certification that aligns with your background and career stage." />}>
        <CamsConnection
          title="The Right Certification Starts With The Right Choice"
          description="Find the certification that aligns with your background and career stage"
          buttonColors={["#a8e6f3", "#fee1c6", "#ffe38f", "#e2d5f8"]}
          images={[
            { image: "hiw_cfe.webp", link: "/cfe-curriculum" },
            { image: "hiw_cia.webp", link: "/cia-curriculum" },
            { image: "hiw_cams.webp", link: "/cams" },
            { image: "hiw_cisa.webp", link: "/cisa" },
          ]}
        />
      </LazySection>

      <LazySection minHeight={300} prerender={false} staticFallback={<DeferredCopy title="AIA Alumni Network" description="Connect with professionals who studied with AIA." />}>
        <HomeAlumniWork />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="Talk to us about CIA Challenge preparation" description="Ask AIA about CIA Challenge training, enrolment, and course support." />}>
        <CourseEnquiryForm course="CIA Challenge" />
      </LazySection>

      <LazySection minHeight={350}>
        <CiaFaq />
      </LazySection>
    </div>
  );
};

export default CIAChallenge;
