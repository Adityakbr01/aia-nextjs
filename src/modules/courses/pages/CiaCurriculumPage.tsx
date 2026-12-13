"use client";
import React, { lazy, Suspense } from "react";

import LazySection from "@/components/common/lazy-section";
import DeferredCopy from "@/components/common/deferred-copy";
import { ssrLazy } from "@/lib/ssrLazy";
import HomeHero from "@/modules/home/components/home-hero";
import CiaCurrAbout from "@/modules/courses/components/cia-curriculam/cia-curr-about";
import BannerLogos from "@/modules/courses/components/common/banner-logos";
import { CIA_REVIEW_SLUGS } from "@/api/testimonials";

const CourseTopStudent = lazy(
  () => import("@/modules/courses/components/common/course-top-student"),
);
const CiaCurrCourseCurriculum = lazy(
  () =>
    import("@/modules/courses/components/cia-curriculam/cia-curr-cource-curriculam"),
);
const CourseResult = lazy(
  () => import("@/modules/courses/components/common/course-result"),
);
const CiaCurrJourney = lazy(
  () => import("@/modules/courses/components/cia-curriculam/cia-curr-journey"),
);
const CiaCurrWhyAia = lazy(
  () => import("@/modules/courses/components/cia-curriculam/cia-curr-why-aia"),
);
const WhatsappCarosal = lazy(
  () => import("@/components/common/whatsapp-carosal"),
);
const CiaCurrHighlight = lazy(
  () => import("@/modules/courses/components/cia-curriculam/cia-curr-highlight"),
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
const CiaCurrCourseLms = lazy(
  () => import("@/modules/courses/components/cia-curriculam/cia-curr-course-lms"),
);
const CfeCurrUnique = lazy(
  () => import("@/modules/courses/components/cia-curriculam/cfe-curr-unique"),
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
const CiaCurrFaq = lazy(
  () => import("@/modules/courses/components/cia-curriculam/cia-curr-faq"),
);

const CIACurriculam = () => {
  return (
    <div>
      {/* Initial Render */}
      <Suspense fallback={null}>
        <CourseEnquiryPopup course="CIA" />
      </Suspense>
      <HomeHero slug="cia-curriculum" />
      <BannerLogos />
      <CiaCurrAbout />

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="We Stand by Results" description="Meet AIA-trained professionals who successfully earned their CIA credential through structured preparation." />}>
        <CourseTopStudent
          courseSlug="cia"
          needPrefix="false"
          title="We Stand by Results"
          subtitle="Meet the latest AIA-trained professionals who successfully earned their CIA credential through structured preparation and expert guidance."
        />
      </LazySection>

      <LazySection minHeight={650}>
        <CiaCurrCourseCurriculum />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Proof of Excellence: Real CIA Results of AIA Students!" description="Explore real CIA exam achievements from AIA students." />}>
        <CourseResult
          course="cia"
          queryKey="cia-certificates"
          title="Proof of Excellence: Real CIA Results of AIA Students!"
        />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="The CIA certification journey" description="Follow a structured path to prepare for the CIA certification with AIA." />}>
        <CiaCurrJourney />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="Why choose AIA for CIA preparation?" description="Build practical internal audit knowledge with structured CIA preparation and expert guidance." />}>
        <CiaCurrWhyAia />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Unfiltered Reflections from AIA-Trained Professionals" description="Read reflections shared by professionals after completing their CIA journey with AIA." />}>
        <WhatsappCarosal
          title="Unfiltered Reflections from AIA-Trained Professionals"
          description="Heartfelt messages shared by professionals after completing their journey with AIA. Each message reflects a different experience. These reflections provide a genuine view of what preparation looks like in real situations, beyond structured testimonials"
          course="CIA"
        />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CIA course highlights" description="Explore the features and support included in AIA’s CIA course." />}>
        <CiaCurrHighlight />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CIA course locations" description="Find AIA CIA training and support locations." />}>
        <CourseMap courseCode="CIA" />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CIA student reviews" description="Read experiences from AIA learners preparing for the CIA certification." />}>
        <CourseReview slugs={CIA_REVIEW_SLUGS} />
      </LazySection>

      <LazySection minHeight={480} prerender={false} staticFallback={<DeferredCopy title="Hear from Our Recently CIA Qualified Professionals on YouTube" description="Watch CIA professionals share exam strategies and career insights." />}>
        <CourseYoutube
          courseSlug="CIA"
          title="Hear from Our Recently Qualified Professionals on YouTube"
          description="Watch AIA-trained professionals share their CIA journey, exam strategies, and career insights in exclusive interviews with Puneet Sir on YouTube."
        />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CIA study resources" description="Access AIA study resources to support your CIA preparation." />}>
        <Pdf brochureTitle="Academy of Internal Audit – CIA Course Brochure" />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Master CIA Concepts with AIA’s Video Learning Series" description="Explore concise video sessions covering key CIA topics." />}>
        <CourseYoutubeLecture
          courseSlug="cia-curriculum"
          title="Master CIA Concepts with AIA’s Video Learning Series"
          description="Explore concise video sessions by Puneet Sir covering key CIA topics, simplified for practical clarity and exam-focused understanding."
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Join AIA CIA LMS" description="Online training and certification course support for CIA learners." />}>
        <CiaCurrCourseLms image="lms_CIA.webp" />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="AIA CIA course benefits" description="See how AIA supports learners preparing for the CIA certification." />}>
        <CfeCurrUnique />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Meet the Professionals Who Successfully Cleared the CIA with AIA" description="Meet AIA achievers who advanced their careers by earning the CIA credential." />}>
        <CourseAchivers
          slug="CIA"
          title="From Aspirants to Certified Internal Auditors - Our Recent CIA Achievers"
          description="Meet AIA proud achievers who advance their careers by achieving the global CIA credential with structured prep and real-world expertise."
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Expert articles, exam tips, and real-world insights for CIA aspirants." />}>
        <CourseBlog
          course="CIA"
          title="Expert articles, exam tips, and real-world insights for CIA aspirants."
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="The Right Certification Starts With The Right Choice" description="Find the certification that aligns with your background and career stage." />}>
        <CamsConnection
          title="The Right Certification Starts With The Right Choice"
          description="Find the certification that aligns with your background and career stage"
          buttonColors={["#a8e6f3", "#e2ffdc", "#ffe38f", "#e2d5f8"]}
          images={[
            { image: "hiw_cfe.webp", link: "/cfe-curriculum" },
            { image: "hiw_ciac.webp", link: "/cia-challenge-curriculum" },
            { image: "hiw_cams.webp", link: "/cams" },
            { image: "hiw_cisa.webp", link: "/cisa" },
          ]}
        />
      </LazySection>

      <LazySection minHeight={300} prerender={false} staticFallback={<DeferredCopy title="AIA Alumni Network" description="Connect with professionals who studied with AIA." />}>
        <HomeAlumniWork />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="Talk to us about CIA preparation" description="Ask AIA about CIA training, enrolment, and course support." />}>
        <CourseEnquiryForm course="CIA" />
      </LazySection>

      <LazySection minHeight={350}>
        <CiaCurrFaq />
      </LazySection>
    </div>
  );
};

export default CIACurriculam;
