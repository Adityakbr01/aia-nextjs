"use client";
import React, { lazy, Suspense } from "react";

import LazySection from "@/components/common/lazy-section";
import DeferredCopy from "@/components/common/deferred-copy";
import { ssrLazy } from "@/lib/ssrLazy";
import HomeHero from "@/modules/home/components/home-hero";
import CamsAbout from "@/modules/courses/components/cams/cams-about";

const CourseTopStudent = lazy(
  () => import("@/modules/courses/components/common/course-top-student"),
);
const CamsCourseCurriculum = lazy(
  () => import("@/modules/courses/components/cams/cams-course-curriculum"),
);
const CourseResult = lazy(
  () => import("@/modules/courses/components/common/course-result"),
);
const CamsJourney = lazy(
  () => import("@/modules/courses/components/cams/cams-journey"),
);
const CamsWhyAia = lazy(() => import("@/modules/courses/components/cams/cams-why-aia"));
const WhatsappCarosal = lazy(
  () => import("@/components/common/whatsapp-carosal"),
);
const CamsHighlight = lazy(
  () => import("@/modules/courses/components/cams/cams-highlight"),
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
const CamsCourseLms = lazy(
  () => import("@/modules/courses/components/cams/cams-course-lms"),
);
const CamsUnique = lazy(() => import("@/modules/courses/components/cams/cams-unique"));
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
const CamsFaq = lazy(() => import("@/modules/courses/components/cams/cams-faq"));

const CAMS = () => {
  return (
    <div>
      {/* Initial Render */}
      <Suspense fallback={null}>
        <CourseEnquiryPopup course="CAMS" />
      </Suspense>
      <HomeHero slug="cams" />
      <CamsAbout />

      <LazySection
        minHeight={420}
        prerender={false}
        staticFallback={
          <DeferredCopy
            title="Meet our CAMS-Certified Professionals"
            description="Meet AIA’s latest achievers who successfully earned their CAMS credential through structured preparation and exam-ready guidance."
          />
        }
      >
        <CourseTopStudent
          courseSlug="cams"
          needPrefix="true"
          title="Meet our CAMS-Certified Professionals"
          subtitle="Meet AIA’s latest achievers who successfully earned their CAMS credential through structured preparation and exam-ready guidance."
        />
      </LazySection>

      <LazySection minHeight={650}>
        <CamsCourseCurriculum />
      </LazySection>

      <LazySection
        minHeight={500}
        prerender={false}
        staticFallback={<DeferredCopy title="Proof of Excellence: Real ACAMS Results of Our Learners!" description="Verified ACAMS certificates earned by qualified professionals who achieved the CAMS credential with AIA." />}
      >
        <CourseResult
          course="CAMS"
          queryKey="cams-certificates"
          title="Proof of Excellence: Real ACAMS Results of Our Learners!"
          description="Verified ACAMS certificates earned by qualified professionals who achieved the CAMS credential with AIA."
        />
      </LazySection>

      <LazySection
        minHeight={500}
        prerender={false}
        staticFallback={<DeferredCopy title="The CAMS certification journey" description="Follow a structured path to prepare for the CAMS certification with AIA." />}
      >
        <CamsJourney />
      </LazySection>

      <LazySection
        minHeight={450}
        prerender={false}
        staticFallback={<DeferredCopy title="Why choose AIA for CAMS preparation?" description="Build practical AML knowledge with structured CAMS preparation and expert guidance." />}
      >
        <CamsWhyAia />
      </LazySection>

      <LazySection
        minHeight={500}
        prerender={false}
        staticFallback={<DeferredCopy title="Unfiltered Reflections from AIA-Trained Professionals" description="Read reflections shared by professionals after completing their CAMS journey with AIA." />}
      >
        <WhatsappCarosal
          title="Unfiltered Reflections from AIA-Trained Professionals"
          description="Heartfelt messages shared by professionals after completing their journey with AIA. Each message reflects a different experience. These reflections provide a genuine view of what preparation looks like in real situations, beyond structured testimonials"
          course="CAMS"
        />
      </LazySection>

      <LazySection
        minHeight={450}
        prerender={false}
        staticFallback={<DeferredCopy title="CAMS course highlights" description="Explore the features and support included in AIA’s CAMS course." />}
      >
        <CamsHighlight />
      </LazySection>

      <LazySection
        minHeight={500}
        prerender={false}
        staticFallback={<DeferredCopy title="CAMS course locations" description="Find AIA CAMS training and support locations." />}
      >
        <CourseMap courseCode="CAMS" />
      </LazySection>

      <LazySection
        minHeight={450}
        prerender={false}
        staticFallback={<DeferredCopy title="CAMS student reviews" description="Read experiences from AIA learners preparing for the CAMS certification." />}
      >
        <CourseReview slug="CAMS" />
      </LazySection>

      <LazySection
        minHeight={480}
        prerender={false}
        staticFallback={<DeferredCopy title="Hear from Our Recently CAMS Qualified Professionals on YouTube" description="Watch CAMS professionals share their exam strategies and career insights." />}
      >
        <CourseYoutube
          courseSlug="cams"
          title="Hear from Our Recently CAMS Qualified Professionals on YouTube"
          description="Watch AIA-trained professionals share their CAMS journey, exam strategies, and career insights in exclusive interviews with Puneet Sir on YouTube."
        />
      </LazySection>

      <LazySection
        minHeight={500}
        prerender={false}
        staticFallback={<DeferredCopy title="CAMS study resources" description="Access AIA study resources to support your CAMS preparation." />}
      >
        <Pdf />
      </LazySection>

      <LazySection
        minHeight={420}
        prerender={false}
        staticFallback={<DeferredCopy title="Master CAMS Concepts with AIA’s Video Learning Series" description="Explore concise video sessions covering key CAMS topics." />}
      >
        <CourseYoutubeLecture
          courseSlug="cams"
          title="Master CAMS Concepts with AIA’s Video Learning Series"
          description="Explore concise video sessions by Puneet Sir covering key CAMS topics, simplified for practical clarity and exam-focused understanding."
        />
      </LazySection>

      <LazySection
        minHeight={420}
        prerender={false}
        staticFallback={<DeferredCopy title="Join AIA CAMS LMS" description="Online training and certification course support for CAMS learners." />}
      >
        <CamsCourseLms
          title="Join AiA CAMS LMS"
          subtitle="Online Training and Certification Course"
          course="CAMS"
          buttonlabel="Talk to Us"
          image="lms_CAMS.webp"
        />
      </LazySection>

      <LazySection
        minHeight={450}
        prerender={false}
        staticFallback={<DeferredCopy title="AIA CAMS course benefits" description="See how AIA supports learners preparing for the CAMS certification." />}
      >
        <CamsUnique />
      </LazySection>

      <LazySection
        minHeight={500}
        prerender={false}
        staticFallback={<DeferredCopy title="Meet the Professionals Who Successfully Cleared the CAMS with AIA" description="Meet AIA achievers who advanced their careers by earning the CAMS credential." />}
      >
        <CourseAchivers
          slug="CAMS"
          title="Meet the Professionals Who Successfully Cleared the CAMS with AIA"
          description="Meet AIA proud achievers who advance their careers by achieving the global CAMS credential with structured prep and real-world expertise."
          titleClass="!text-[1rem] md:!text-3xl"
        />
      </LazySection>

      <LazySection
        minHeight={420}
        prerender={false}
        staticFallback={<DeferredCopy title="Expert articles, exam tips, and real-world insights for CAMS aspirants." />}
      >
        <CourseBlog
          course="CAMS"
          title="Expert articles, exam tips, and real-world insights for CAMS aspirants."
        />
      </LazySection>

      <LazySection
        minHeight={420}
        prerender={false}
        staticFallback={<DeferredCopy title="The Right Certification Starts With The Right Choice" description="Find the certification that aligns with your background and career stage." />}
      >
        <CamsConnection
          title="The Right Certification Starts With The Right Choice"
          description="Find the certification that aligns with your background and career stage"
          images={[
            { image: "hiw_cfe.webp", link: "/cfe-curriculum" },
            { image: "hiw_cia.webp", link: "/cia-curriculum" },
            { image: "hiw_ciac.webp", link: "/cia-challenge-curriculum" },
            { image: "hiw_cisa.webp", link: "/cisa" },
          ]}
          buttonColors={["#a8e6f3", "#fee1c6", "#e2ffdc", "#e2d5f8"]}
        />
      </LazySection>

      <LazySection
        minHeight={300}
        prerender={false}
        staticFallback={<DeferredCopy title="AIA Alumni Network" description="Connect with professionals who studied with AIA." />}
      >
        <HomeAlumniWork />
      </LazySection>

      <LazySection
        minHeight={450}
        prerender={false}
        staticFallback={<DeferredCopy title="Talk to us about CAMS preparation" description="Ask AIA about CAMS training, enrolment, and course support." />}
      >
        <CourseEnquiryForm course="CAMS" />
      </LazySection>

      <LazySection minHeight={350}>
        <CamsFaq />
      </LazySection>
    </div>
  );
};

export default CAMS;
