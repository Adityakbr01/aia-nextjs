"use client";
import React, { lazy, Suspense } from "react";

import DeferredPopUp from "@/components/common/deferred-popup";
import LazySection from "@/components/common/lazy-section";
import ContactHero from "@/modules/contact/components/contact-hero";
import ContactReachOut from "@/modules/contact/components/contact-reach-out";
import { ssrLazy } from "@/lib/ssrLazy";

const ContactHighlight = lazy(
  () => import("@/modules/contact/components/contact-highlight"),
);
const CourseTopStudent = lazy(
  () => import("@/modules/courses/components/common/course-top-student"),
);
const HomeAlumniWork = lazy(
  () => import("@/modules/home/components/home-alumini-work"),
);
const ContactMap = ssrLazy(() => import("@/modules/contact/components/contact-map"));
const ContactUnique = lazy(() => import("@/modules/contact/components/contact-unique"));
const HomeReview = lazy(() => import("@/modules/home/components/home-review"));
const ContactLocation = lazy(
  () => import("@/modules/contact/components/contact-location"),
);

const Contact = () => {
  return (
    <div>
      {/* Initial render */}
      <DeferredPopUp slug="Contact" />
      <ContactHero />
      <ContactReachOut />

      <Suspense fallback={null}>
        <ContactHighlight />
      </Suspense>

      <Suspense fallback={null}>
        <CourseTopStudent
          courseSlug="all"
          needPrefix="false"
          title="Recent Passout Students"
          subtitle="Our successful graduates making a difference in the industry"
        />
      </Suspense>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="AIA alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">AIA Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who studied with the Academy of Internal Audit.</p>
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
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="AIA locations">
            <h2 className="text-2xl font-bold text-[#0F3652]">Academy of Internal Audit locations</h2>
            <p className="mt-3 text-[#0F3652]">Find AIA training and support locations.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <ContactMap />
        </Suspense>
      </LazySection>

      <Suspense fallback={null}>
        <ContactUnique />
      </Suspense>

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

      <LazySection
        minHeight="300px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Contact locations">
            <h2 className="text-2xl font-bold text-[#0F3652]">Contact locations</h2>
            <p className="mt-3 text-[#0F3652]">Find Academy of Internal Audit contact locations and support details.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <ContactLocation />
        </Suspense>
      </LazySection>
    </div>
  );
};

export default Contact;
