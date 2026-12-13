"use client";
import React, { lazy, Suspense } from "react";

import LazySection from "@/components/common/lazy-section";
import DeferredCopy from "@/components/common/deferred-copy";
import { ssrLazy } from "@/lib/ssrLazy";
import HomeHero from "@/modules/home/components/home-hero";
import CfeAbout from "@/modules/courses/components/cfe-curriculam/cfe-about";

const CourseTopStudent = lazy(
  () => import("@/modules/courses/components/common/course-top-student"),
);
const CfeCourseCurriculum = lazy(
  () => import("@/modules/courses/components/cfe-curriculam/cfe-cource-curriculam"),
);
const CourseResult = lazy(
  () => import("@/modules/courses/components/common/course-result"),
);
const CfeJourney = lazy(
  () => import("@/modules/courses/components/cfe-curriculam/cfe-journey"),
);
const CfeResidentialBanner = lazy(
  () => import("@/modules/courses/components/cfe-curriculam/cfe-residential-banner"),
);
const CfeWhyAia = lazy(
  () => import("@/modules/courses/components/cfe-curriculam/cfe-why-aia"),
);
const WhatsappCarosal = lazy(
  () => import("@/components/common/whatsapp-carosal"),
);
const CfeHighlight = lazy(
  () => import("@/modules/courses/components/cfe-curriculam/cfe-highlight"),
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
const CfeCourseLms = lazy(
  () => import("@/modules/courses/components/cfe-curriculam/cfe-course-lms"),
);
const CfeUnique = lazy(
  () => import("@/modules/courses/components/cfe-curriculam/cfe-unique"),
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
const CfeFaq = lazy(
  () => import("@/modules/courses/components/cfe-curriculam/cfe-faq"),
);

const CFECurriculam = () => {
  return (
    <div className="min-h-screen">
      {/* Initial render */}
      <Suspense fallback={null}>
        <CourseEnquiryPopup course="CFE" />
      </Suspense>
      <HomeHero slug="cfe-curriculum" />
      <CfeAbout />

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Professionals Who Excelled in the CFE Exam with 90%+ Scores" description="Meet AIA-trained professionals who achieved strong CFE exam results through structured preparation." />}>
        <CourseTopStudent
          courseSlug="cfe"
          subtitle="Professionals trained by AIA who achieved 90% and above, reflecting strong exam readiness and depth of subject knowledge."
          needPrefix="false"
          title="Professionals Who Excelled in the CFE Exam with 90%+ Scores"
        />
      </LazySection>

      <LazySection minHeight={650}>
        <CfeCourseCurriculum />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Verified CFE Exam Results Achieved by AIA Learners" description="Explore verified CFE exam achievements from AIA learners." />}>
        <CourseResult
          course="CFE"
          queryKey="cfe-certificates"
          title="Verified CFE Exam Results Achieved by AIA Learners"
          description="Each certificate represents a real CFE exam achievement, verified by ACFE, highlighting their successful completion of the globally recognized certification."
        />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="The CFE certification journey" description="Follow a structured path to prepare for the CFE certification with AIA." />}>
        <CfeJourney />
      </LazySection>

      {/* <LazySection minHeight={640}>
        <CfeResidentialBanner />
      </LazySection> */}

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="Why choose AIA for CFE preparation?" description="Build practical fraud examination knowledge with structured CFE preparation and expert guidance." />}>
        <CfeWhyAia />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Unfiltered Reflections from AIA-Trained Professionals" description="Read reflections shared by professionals after completing their CFE journey with AIA." />}>
        <WhatsappCarosal
          title="Unfiltered Reflections from AIA-Trained Professionals"
          description="Heartfelt messages shared by professionals after completing their journey with AIA.
Each message reflects a different experience. These reflections provide a genuine view of what preparation looks like in real situations, beyond structured testimonials"
          course="CFE"
        />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CFE course highlights" description="Explore the features and support included in AIA’s CFE course." />}>
        <CfeHighlight />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CFE course locations" description="Find AIA CFE training and support locations." />}>
        <CourseMap courseCode="CFE" />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CFE student reviews" description="Read experiences from AIA learners preparing for the CFE certification." />}>
        <CourseReview slug="CFE" />
      </LazySection>

      <LazySection minHeight={480} prerender={false} staticFallback={<DeferredCopy title="Hear from Our Recently CFE Qualified Professionals on YouTube" description="Watch CFE professionals share exam strategies and career insights." />}>
        <CourseYoutube
          courseSlug="cfe"
          title="Hear from Our Recently CFE Qualified Professionals on YouTube"
          description="Watch AIA-trained professionals share their CFE journey, exam strategies, and career insights in exclusive interviews with Puneet Sir on YouTube."
        />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CFE study resources" description="Access AIA study resources to support your CFE preparation." />}>
        <Pdf brochureTitle="Academy of Internal Audit – Course Brochure" />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Master CFE Concepts with AIA’s Video Learning Series" description="Explore concise video sessions covering key CFE topics." />}>
        <CourseYoutubeLecture
          courseSlug="cfe-curriculum"
          title="Master CFE Concepts with AIA’s Video Learning Series"
          description="Explore concise video sessions by Puneet Sir covering key CFE topics, simplified for practical clarity and exam-focused understanding"
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Join AIA CFE LMS" description="Online training and certification course support for CFE learners." />}>
        <CfeCourseLms image="lms_CFE.webp" />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="AIA CFE course benefits" description="See how AIA supports learners preparing for the CFE certification." />}>
        <CfeUnique />
      </LazySection>

      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Meet the Professionals Who Successfully Cleared the CFE with AIA" description="Meet AIA achievers who advanced their careers by earning the CFE credential." />}>
        <CourseAchivers
          slug="cfe"
          title="Meet the Professionals Who Successfully Cleared the CFE with AIA"
          description="Meet AIA proud achievers who advance their careers by achieving the global CFE credential with structured prep and real-world expertise."
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Expert articles, exam tips, and real-world insights for CFE aspirants." />}>
        <CourseBlog
          course="CFE"
          title="Expert articles, exam tips, and real-world insights for CFE aspirants."
        />
      </LazySection>

      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="The Right Certification Starts With The Right Choice" description="Find the certification that aligns with your background and career stage." />}>
        <CamsConnection
          title="The Right Certification Starts With The Right Choice"
          description="Find the certification that aligns with your background and career stage"
          images={[
            { image: "hiw_cia.webp", link: "/cia-curriculum" },
            { image: "hiw_ciac.webp", link: "/cia-challenge-curriculum" },
            { image: "hiw_cams.webp", link: "/cams" },
            { image: "hiw_cisa.webp", link: "/cisa" },
          ]}
          buttonColors={["#fee1c6", "#e2ffdc", "#ffe38f", "#e2d5f8"]}
        />
      </LazySection>

      <LazySection minHeight={300} prerender={false} staticFallback={<DeferredCopy title="AIA Alumni Network" description="Connect with professionals who studied with AIA." />}>
        <HomeAlumniWork />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="Talk to us about CFE preparation" description="Ask AIA about CFE training, enrolment, and course support." />}>
        <CourseEnquiryForm course="CFE" />
      </LazySection>

      <LazySection minHeight={350}>
        <CfeFaq />
      </LazySection>
    </div>
  );
};

export default CFECurriculam;
