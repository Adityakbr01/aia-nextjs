"use client";
import { lazy, Suspense } from "react";

import DeferredPopUp from "@/components/common/deferred-popup";
import LazySection from "@/components/common/lazy-section";
import PassoutBanner from "@/modules/alumni/components/passout-banner";
import PassoutResult from "@/modules/alumni/components/passout-result";

const PassoutSucess = lazy(
  () => import("@/modules/alumni/components/passout-success"),
);
const WeeklyAchievers = lazy(
  () => import("@/modules/alumni/components/weekly-achievers"),
);
const AllYoutube = lazy(() => import("@/components/common/get-all-youtube"));
const WhatsappCarosal = lazy(
  () => import("@/components/common/whatsapp-carosal"),
);
const HomeReview = lazy(() => import("@/modules/home/components/home-review"));
const AlumniDirectory = lazy(
  () => import("@/modules/alumni/components/alumni-directory"),
);
const HomeAlumniWork = lazy(
  () => import("@/modules/home/components/home-alumini-work"),
);

const OurPassout = () => {
  return (
    <div>
      {/* Initial Render */}
      <DeferredPopUp slug="Passed-Out" />
      <PassoutBanner />
      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Weekly achievers">
            <h2 className="text-2xl font-bold text-[#0F3652]">Weekly Achievers</h2>
            <p className="mt-3 text-[#0F3652]">See the latest professionals progressing through AIA certification.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <WeeklyAchievers />
        </Suspense>
      </LazySection>
      <PassoutResult />

      <LazySection
        minHeight="420px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Alumni directory">
            <h2 className="text-2xl font-bold text-[#0F3652]">Alumni Directory</h2>
            <p className="mt-3 text-[#0F3652]">Explore the AIA alumni community.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <AlumniDirectory />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="420px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Success stories">
            <h2 className="text-2xl font-bold text-[#0F3652]">Success Stories</h2>
            <p className="mt-3 text-[#0F3652]">Read how AIA learners reached their certification goals.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <PassoutSucess />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Professional interviews">
            <h2 className="text-2xl font-bold text-[#0F3652]">Hear from Our Recently Qualified Professionals on YouTube</h2>
            <p className="mt-3 text-[#0F3652]">Watch AIA-trained professionals share their success stories, exam strategies, and career insights.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <AllYoutube
            title="Hear from Our Recently Qualified Professionals on YouTube"
            description="Watch AIA-trained professionals share their success stories, exam strategies, and career insights in exclusive interviews with Puneet Sir on YouTube."
          />
        </Suspense>
      </LazySection>

      <LazySection
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="Professional reflections">
            <h2 className="text-2xl font-bold text-[#0F3652]">Unfiltered Reflections from AIA-Trained Professionals</h2>
            <p className="mt-3 text-[#0F3652]">Read reflections shared by professionals after completing their journey with AIA.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <WhatsappCarosal
            title="Unfiltered Reflections from AIA-Trained Professionals"
            description="Heartfelt messages shared by professionals after completing their journey with AIA.
Each message reflects a different experience. These reflections provide a genuine view of what preparation looks like in real situations, beyond structured testimonials"
            course="all"
          />
        </Suspense>
      </LazySection>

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
        minHeight="360px"
        prerender={false}
        staticFallback={
          <section className="mx-auto max-w-5xl px-4 py-16" aria-label="AIA alumni network">
            <h2 className="text-2xl font-bold text-[#0F3652]">AIA Alumni Network</h2>
            <p className="mt-3 text-[#0F3652]">Connect with professionals who studied with AIA.</p>
          </section>
        }
      >
        <Suspense fallback={null}>
          <HomeAlumniWork />
        </Suspense>
      </LazySection>
    </div>
  );
};

export default OurPassout;
