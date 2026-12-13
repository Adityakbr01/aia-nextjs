"use client";
import { lazy, Suspense } from "react";

import LazySection from "@/components/common/lazy-section";
import DeferredCopy from "@/components/common/deferred-copy";
import CisaAbout from "@/modules/courses/components/cisa/cisa-about";
import HomeHero from "@/modules/home/components/home-hero";

// const CourseTopStudent = lazy(
//   () => import("@/modules/courses/components/common/course-top-student"),
// );
const CisaCourseCurriculum = lazy(
  () => import("@/modules/courses/components/cisa/cisa-course-curriculum"),
);
const CisaEligibility = lazy(
  () => import("@/modules/courses/components/cisa/cisa-eligibility"),
);
const CourseResult = lazy(
  () => import("@/modules/courses/components/common/course-result"),
);
const CisaJourney = lazy(
  () => import("@/modules/courses/components/cisa/cisa-journey"),
);
const CisaWhyAia = lazy(() => import("@/modules/courses/components/cisa/cisa-why-aia"));
const WhatsappCarosal = lazy(
  () => import("@/components/common/whatsapp-carosal"),
);
const CisaHighlight = lazy(
  () => import("@/modules/courses/components/cisa/cisa-highlight"),
);
const CisaIndiaMap = lazy(
  () => import("@/modules/courses/components/cisa/cisa-india-map"),
);
const CourseReview = lazy(() => import("@/components/common/course-review"));
const CourseYoutube = lazy(
  () => import("@/modules/courses/components/common/course-youtube"),
);
const Pdf = lazy(() => import("@/components/common/pdf"));
const CourseYoutubeLecture = lazy(
  () => import("@/modules/courses/components/common/course-youtube-lecture"),
);
const CisaCourseLms = lazy(
  () => import("@/modules/courses/components/cisa/cisa-course-lms"),
);
const CisaUnique = lazy(() => import("@/modules/courses/components/cisa/cisa-unique"));
const CourseAchivers = lazy(
  () => import("@/components/common/course-achivers"),
);
const HomeBlog = lazy(() => import("@/modules/home/components/home-blogs"));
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
const CisaFaq = lazy(() => import("@/modules/courses/components/cisa/cisa-faq"));

const CISA = () => {
  return (
    <div>
      {/* Initial load */}
      <Suspense fallback={null}>
        <CourseEnquiryPopup course="CISA" />
      </Suspense>
      <HomeHero slug="cisa" />
      {/* <BannerLogos /> */}
      <CisaAbout />

      {/* <LazySection minHeight={420}>
        <CourseTopStudent
          courseSlug="all"
          needPrefix="true"
          title="Meet our AIA Certified Achievers"
          subtitle="Meet AIA’s latest achievers who successfully earned their credentials through structured preparation and exam-ready guidance."
        />
      </LazySection> */}

      {/* Eligibility Requirements */}
      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CISA eligibility requirements" description="Understand the eligibility requirements and preparation path for the CISA certification." />}>
        <CisaEligibility />
      </LazySection>

      {/* Journey Guide */}
      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="The CISA certification journey" description="Follow a structured path to prepare for the CISA certification with AIA." />}>
        <CisaJourney />
      </LazySection>

      {/* Why AIA / Key Advantages (Diamonds) */}
      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="Why choose AIA for CISA preparation?" description="Build practical information systems audit knowledge with structured CISA preparation and expert guidance." />}>
        <CisaWhyAia />
      </LazySection>

      {/* Reflections / Testimonials */}
      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Unfiltered Reflections from AIA-Trained Professionals" description="Read reflections shared by professionals after completing their CISA journey with AIA." />}>
        <WhatsappCarosal
          title="Unfiltered Reflections from AIA-Trained Professionals"
          description="Heartfelt messages shared by professionals after completing their journey with AIA. Each message reflects a different experience. These reflections provide a genuine view of what preparation looks like in real situations, beyond structured testimonials."
          course="all"
        />
      </LazySection>

      {/* Highlights / Accreditations */}
      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CISA course highlights" description="Explore the features and support included in AIA’s CISA course." />}>
        <CisaHighlight />
      </LazySection>

      {/* Custom India Map & States List */}
      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CISA course locations" description="Find AIA CISA training and support locations." />}>
        <CisaIndiaMap />
      </LazySection>

      {/* Google Reviews */}
      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="CISA student reviews" description="Read experiences from AIA learners preparing for the CISA certification." />}>
        <CourseReview
          slug="home"
          title="300+ Professional Experiences Shared"
          limit={5}
        />
      </LazySection>

      {/* YouTube Success Interviews */}
      <LazySection minHeight={480} prerender={false} staticFallback={<DeferredCopy title="Hear from Our Recently Qualified Professionals on YouTube" description="Watch CISA professionals share exam strategies and career insights." />}>
        <CourseYoutube
          courseSlug="cisa"
          title="Hear from Our Recently Qualified Professionals on YouTube"
          description="Watch AIA-trained professionals share their CISA journey, exam strategies, and career insights in exclusive interviews with Puneet Sir on YouTube."
        />
      </LazySection>

      {/* Know Your Trainer */}
      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CISA study resources" description="Access AIA study resources to support your CISA preparation." />}>
        <Pdf />
      </LazySection>

      {/* Video Concept Lectures */}
      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Master CISA Concepts with AIA’s Video Learning Series" description="Explore concise video sessions covering key CISA topics." />}>
        <CourseYoutubeLecture
          courseSlug="cisa"
          title="Master CISA Concepts with AIA’s Video Learning Series"
          description="Explore concise video sessions by Puneet Sir covering key CISA topics, simplified for practical clarity and exam-focused understanding."
        />
      </LazySection>

      {/* Curriculum Accordion/Tabs */}
      <LazySection minHeight={650} prerender={false} staticFallback={<DeferredCopy title="CISA Certification Curriculum" description="Explore the five CISA domains, information systems audit process, IT governance, implementation, operations, resilience, and protection of information assets." />}>
        <CisaCourseCurriculum />
      </LazySection>

      {/* Curriculum Results certificates */}
      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="CISA exam results" description="See exam results and certification outcomes from AIA CISA professionals." />}>
        <CourseResult
          course="cisa"
          queryKey="cisa-certificates"
          title="CISA Exam Results by AIA Professionals"
          description="Actual score results of professionals who cleared the CISA Exam through AIA’s structured, exam-focused preparation."
        />
      </LazySection>

      {/* Study Materials & ISACA Prep Kit slider */}
      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="CISA study materials and LMS" description="Access online training, study materials, and certification course support for CISA learners." />}>
        <CisaCourseLms image="lms_CISA.webp" />
      </LazySection>

      {/* Unique features checklist */}
      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="AIA CISA course benefits" description="See how AIA supports learners preparing for the CISA certification." />}>
        <CisaUnique />
      </LazySection>

      {/* Achievers list */}
      <LazySection minHeight={500} prerender={false} staticFallback={<DeferredCopy title="Meet the Professionals Who Earned Their CISA Credential" description="Meet AIA achievers who advanced their careers by earning the CISA credential." />}>
        <CourseAchivers
          slug="cisa"
          title="From Aspirants to Globally Certified Professionals - Our Recent Achievers"
          description="Meet AIA's proud achievers who advance their careers by achieving the CFE, CIA & CAMS credentials with structured prep and real-world expertise."
        />
      </LazySection>

      {/* Blogs */}
      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="Expert articles, exam tips, and real-world insights for CISA aspirants." />}>
        <HomeBlog />
      </LazySection>

      {/* Right Choice Connection */}
      <LazySection minHeight={420} prerender={false} staticFallback={<DeferredCopy title="The Right Certification Starts With The Right Choice" description="Find the certification that aligns with your background and career stage." />}>
        <CamsConnection
          title="The Right Certification Starts With The Right Choice"
          description="Find the certification that aligns with your background and career stage"
          buttonColors={["#a8e6f3", "#fee1c6", "#e2ffdc", "#ffe38f"]}
          images={[
            { image: "hiw_cfe.webp", link: "/cfe-curriculum" },
            { image: "hiw_cia.webp", link: "/cia-curriculum" },
            { image: "hiw_ciac.webp", link: "/cia-challenge-curriculum" },
            { image: "hiw_cams.webp", link: "/cams" },
          ]}
        />
      </LazySection>

      {/* Alumni Work marquee */}
      <LazySection minHeight={300} prerender={false} staticFallback={<DeferredCopy title="AIA Alumni Network" description="Connect with professionals who studied with AIA." />}>
        <HomeAlumniWork />
      </LazySection>

      <LazySection minHeight={450} prerender={false} staticFallback={<DeferredCopy title="Talk to us about CISA preparation" description="Ask AIA about CISA training, enrolment, and course support." />}>
        <CourseEnquiryForm course="CISA" />
      </LazySection>

      {/* FAQs */}
      <LazySection minHeight={350} prerender={false} staticFallback={<DeferredCopy title="CISA Certification FAQs" description="Find answers about CISA certification, exam preparation, registration, and AIA course support." />}>
        <CisaFaq />
      </LazySection>
    </div>
  );
};

export default CISA;
