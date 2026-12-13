/** Static route SEO registry: per-route title/description/keywords/canonical plus each page's base Schema.org entities (Organization, WebPage, Course, ...). Breadcrumb trails and the FAQ-route map live here too; getSeoForRoute (./resolve) enriches entries with live FAQ/Review schemas. Titles/descriptions are the exact indexed copy — do not reword casually. */
import type { RouteSeoEntry } from "@/seo/types";
import {
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
} from "@/seo/schema/organization";
import { createCourseSchema } from "@/seo/schema/course";
import { createWebPageSchema } from "@/seo/schema/webpage";
import { courseSchemaData } from "@/seo/schema/course-data";
import { getMetaKeywords } from "@/seo/routes/keywords";

/**
 * Canonical course entities reused across the homepage list and each course route.
 *
 * NOTE (course structured data fix): `offer` (price + priceCurrency) and
 * `courseInstance` (courseMode + dates) values come from
 * `src/seo/config/courseSchemaData.ts`. That file currently contains MOCK
 * placeholders with TODO markers; replace them with verified business data
 * before relying on the Course rich-result output.
 */
export const COURSE_SCHEMAS = {
  "/cfe-curriculum": {
    name: "Certified Fraud Examiner (CFE) Training",
    description:
      "Get Certification in Certified Fraud Examiner Course with AIA Institute to become a skilled Certified Fraud Investigator and unlock fraud prevention mystery.",
    path: "/cfe-curriculum",
    ...courseSchemaData["/cfe-curriculum"],
  },
  "/cia-curriculum": {
    name: "Certified Internal Auditor (CIA) Training",
    description:
      "Elevate your auditing career with AIA Institute which help you to ace your Certified Internal Auditor Course (CIA) and get your Internal Audit Certification.",
    path: "/cia-curriculum",
    ...courseSchemaData["/cia-curriculum"],
  },
  "/cia-challenge-curriculum": {
    name: "CIA Challenge Exam Training",
    description:
      "Short on time? AIA's CIA Challenge Prep helps busy auditors fast-track their certification with flexible notes, expert-recorded lectures, and 1:1 live support. Enroll today!",
    path: "/cia-challenge-curriculum",
    ...courseSchemaData["/cia-challenge-curriculum"],
  },
  "/cams": {
    name: "Certified Anti-Money Laundering Specialist (CAMS) Training",
    description:
      "Prepare to excel in CAMS Certification Exam with AIA's CAMS Study Guide and CAMS Practice Questions provided for Certified Anti Money Laundering Specialist.",
    path: "/cams",
    ...courseSchemaData["/cams"],
  },
  "/cisa": {
    name: "Certified Information Systems Auditor (CISA) Training",
    description:
      "Prepare to excel in CISA Certification Exam with AIA's CISA Prep Course. Get access to official ISACA study resource kits, recorded video lectures, and doubt sessions.",
    path: "/cisa",
    ...courseSchemaData["/cisa"],
  },
} as const;

const HOME_COURSE_SCHEMAS = Object.values(COURSE_SCHEMAS).map(createCourseSchema);

/**
 * Complete catalog of static application routes and their pre-configured SEO payloads.
 */
export const ROUTE_SEO: Record<string, RouteSeoEntry> = {
  "/": {
    title: "Expert Training for CFE, CIA, CAMS & CISA Certification | AIA",
    description:
      "Academy of Internal Audit offers expert-led CIA, CFE, CAMS & CISA training with a 99.6% success rate, helping professionals achieve global certifications.",
    keywords: getMetaKeywords("homepage"),
    canonicalPath: "/",
    author: "Academy of Internal Audit",
    publisher: "Academy of Internal Audit (AIA)",
    schemas: [
      organizationSchema,
      localBusinessSchema,
      websiteSchema,
      createWebPageSchema(
        "/",
        "Expert Training for CFE, CIA, CAMS & CISA Certification | AIA",
        "Academy of Internal Audit offers expert-led CIA, CFE, CAMS & CISA training with a 99.6% success rate, helping professionals achieve global certifications.",
      ),
      ...HOME_COURSE_SCHEMAS,
    ],
  },
  "/about-aia": {
    title: "About Academy of Internal Audit (AIA) | Our Expertise",
    description:
      "Learn about Academy of Internal Audit, our professional certification training, experienced faculty and learning support for audit, fraud and compliance",
    keywords:
      "About AIA, Academy of Internal Audit history, AIA success rate, professional training institute",
    canonicalPath: "/about-aia",
    author: "Academy of Internal Audit",
    publisher: "Academy of Internal Audit (AIA)",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/about-aia",
        "About Academy of Internal Audit (AIA) | Our Expertise",
        "Learn about Academy of Internal Audit, our professional certification training, experienced faculty and learning support for audit, fraud and compliance",
      ),
    ],
  },
  "/cfe-curriculum": {
    title: "Certified Fraud Examiner (CFE) Course & Training | AIA",
    description:
      "Get Certification in Certified Fraud Examiner Course with AIA Institute to become a skilled Certified Fraud Investigator and unlock fraud prevention mystery.",
    keywords: getMetaKeywords("cfe"),
    canonicalPath: "/cfe-curriculum",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cfe-curriculum",
        "Certified Fraud Examiner (CFE) Course & Training | AIA",
        "Get Certification in Certified Fraud Examiner Course with AIA Institute to become a skilled Certified Fraud Investigator and unlock fraud prevention mystery.",
      ),
      createCourseSchema(COURSE_SCHEMAS["/cfe-curriculum"]),
    ],
  },
  "/cia-curriculum": {
    title: "Certified Internal Auditor (CIA) Course & Training | AIA",
    description:
      "Elevate your auditing career with AIA Institute which help you to ace your Certified Internal Auditor Course (CIA) and get your Internal Audit Certification.",
    keywords: getMetaKeywords("cia"),
    canonicalPath: "/cia-curriculum",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cia-curriculum",
        "Certified Internal Auditor (CIA) Course & Training | AIA",
        "Elevate your auditing career with AIA Institute which help you to ace your Certified Internal Auditor Course (CIA) and get your Internal Audit Certification.",
      ),
      createCourseSchema(COURSE_SCHEMAS["/cia-curriculum"]),
    ],
  },
  "/cia-challenge-curriculum": {
    title: "CIA Challenge Exam Prep Course & Study Support | AIA",
    description:
      "Short on time? AIA's CIA Challenge Prep helps busy auditors fast-track their certification with flexible notes, expert-recorded lectures, and 1:1 live support. Enroll today!",
    keywords: getMetaKeywords("ciaChallenge"),
    canonicalPath: "/cia-challenge-curriculum",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cia-challenge-curriculum",
        "CIA Challenge Exam Prep Course & Study Support | AIA",
        "Short on time? AIA's CIA Challenge Prep helps busy auditors fast-track their certification with flexible notes, expert-recorded lectures, and 1:1 live support. Enroll today!",
      ),
      createCourseSchema(COURSE_SCHEMAS["/cia-challenge-curriculum"]),
    ],
  },
  "/cams": {
    title: "CAMS Course: Certified Anti-Money Laundering Specialist",
    description:
      "Prepare to excel in CAMS Certification Exam with AIA's CAMS Study Guide and CAMS Practice Questions provided for Certified Anti Money Laundering Specialist.",
    keywords: getMetaKeywords("cams"),
    canonicalPath: "/cams",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cams",
        "CAMS Course: Certified Anti-Money Laundering Specialist",
        "Prepare to excel in CAMS Certification Exam with AIA's CAMS Study Guide and CAMS Practice Questions provided for Certified Anti Money Laundering Specialist.",
      ),
      createCourseSchema(COURSE_SCHEMAS["/cams"]),
    ],
  },
  "/cisa": {
    title: "CISA Certification Course & Exam Training | AIA",
    description:
      "Prepare to excel in CISA Certification Exam with AIA's CISA Prep Course. Get access to official ISACA study resource kits, recorded video lectures, and doubt sessions.",
    keywords: getMetaKeywords("cisa"),
    canonicalPath: "/cisa",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cisa",
        "CISA Certification Course & Exam Training | AIA",
        "Prepare to excel in CISA Certification Exam with AIA's CISA Prep Course. Get access to official ISACA study resource kits, recorded video lectures, and doubt sessions.",
      ),
      createCourseSchema(COURSE_SCHEMAS["/cisa"]),
    ],
  },
  "/blogs": {
    title: "Audit Certification Blogs: CIA, CFE, CAMS & CISA | AIA",
    description:
      "Read expert insights and practical guides on CIA, CFE, CAMS, CISA, internal audit, fraud examination and anti-money laundering certifications.",
    keywords: getMetaKeywords("blogs"),
    canonicalPath: "/blogs",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/blogs",
        "Audit Certification Blogs: CIA, CFE, CAMS & CISA | AIA",
        "Read expert insights and practical guides on CIA, CFE, CAMS, CISA, internal audit, fraud examination and anti-money laundering certifications.",
      ),
    ],
  },
  "/alumni-network": {
    title: "AIA Alumni Network | CIA, CFE & CAMS Success Stories",
    description:
      "Discover AIA alumni stories and professional milestones from CIA, CFE and CAMS learners across countries. Explore the network and their certification journeys.",
    keywords:
      "AIA alumni, student success stories, CIA pass outs, CFE results, CAMS success",
    canonicalPath: "/alumni-network",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/alumni-network",
        "AIA Alumni Network | CIA, CFE & CAMS Success Stories",
        "Discover AIA alumni stories and professional milestones from CIA, CFE and CAMS learners across countries. Explore the network and their certification journeys.",
      ),
    ],
  },
  "/fillter": {
    title: "Alumni Filter Directory | Academy of Internal Audit",
    description:
      "Search and filter through the Academy of Internal Audit global professional network and alumni directory.",
    keywords:
      "AIA alumni directory, filter alumni, CFE directory, CIA directory, CAMS directory",
    canonicalPath: "/fillter",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/fillter",
        "Alumni Filter Directory | Academy of Internal Audit",
        "Search and filter through the Academy of Internal Audit global professional network and alumni directory.",
      ),
    ],
  },
  "/filter": {
    title: "Alumni Filter Directory | Academy of Internal Audit",
    description:
      "Search and filter through the Academy of Internal Audit global professional network and alumni directory.",
    keywords:
      "AIA alumni directory, filter alumni, CFE directory, CIA directory, CAMS directory",
    canonicalPath: "/fillter",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/fillter",
        "Alumni Filter Directory | Academy of Internal Audit",
        "Search and filter through the Academy of Internal Audit global professional network and alumni directory.",
      ),
    ],
  },
  "/aia-times": {
    title: "AIA Times | News, Magazines & Media Updates",
    description:
      "Explore AIA Times for magazines, news, media coverage, press mentions, expert insights and updates from the Academy of Internal Audit.",
    keywords:
      "AIA Times, AIA magazine, Academy of Internal Audit news, fraud examination insights, audit magazine",
    canonicalPath: "/aia-times",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/aia-times",
        "AIA Times | News, Magazines & Media Updates",
        "Explore AIA Times for magazines, news, media coverage, press mentions, expert insights and updates from the Academy of Internal Audit.",
      ),
    ],
  },
  "/aia-times/flip-book": {
    title: "AIA Times Flip Book - Interactive Magazine Reader | AIA",
    description:
      "Read the AIA Times magazine in an interactive flip book experience with expert insights, news, and updates from the Academy of Internal Audit.",
    keywords:
      "AIA Times flip book, AIA magazine reader, audit magazine online, fraud examination insights",
    canonicalPath: "/aia-times/flip-book",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/aia-times/flip-book",
        "AIA Times Flip Book - Interactive Magazine Reader | AIA",
        "Read the AIA Times magazine in an interactive flip book experience with expert insights, news, and updates from the Academy of Internal Audit.",
      ),
    ],
  },
  "/cfe-free-resources": {
    title: "Free CFE Study Material, Practice Questions & Resources",
    description:
      "Access free CFE study material, practice questions, flashcards and video resources to support your Certified Fraud Examiner exam preparation.",
    keywords:
      "free CFE resources, CFE practice questions, CFE flashcards, CFE study material",
    canonicalPath: "/cfe-free-resources",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cfe-free-resources",
        "Free CFE Study Material, Practice Questions & Resources",
        "Access free CFE study material, practice questions, flashcards and video resources to support your Certified Fraud Examiner exam preparation.",
      ),
    ],
  },
  "/cia-free-resources": {
    title: "Free CIA Study Material, Practice Questions & Resources",
    description:
      "Explore free CIA study material, practice questions, flashcards and video resources to support your Certified Internal Auditor exam preparation.",
    keywords:
      "free CIA resources, CIA practice questions, CIA study guide, internal audit free prep",
    canonicalPath: "/cia-free-resources",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cia-free-resources",
        "Free CIA Study Material, Practice Questions & Resources",
        "Explore free CIA study material, practice questions, flashcards and video resources to support your Certified Internal Auditor exam preparation.",
      ),
    ],
  },
  "/cams-free-resources": {
    title: "Free CAMS Study Material, Practice Questions & Resources",
    description:
      "Access free CAMS study material, practice questions and learning resources to build your understanding of anti-money laundering and CAMS exam topics.",
    keywords:
      "free CAMS resources, CAMS practice questions, CAMS study material",
    canonicalPath: "/cams-free-resources",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cams-free-resources",
        "Free CAMS Study Material, Practice Questions & Resources",
        "Access free CAMS study material, practice questions and learning resources to build your understanding of anti-money laundering and CAMS exam topics.",
      ),
    ],
  },
  "/cisa-free-resources": {
    title: "Free CISA Study Material, Practice Questions & Resources",
    description:
      "Explore free CISA study material, domain-wise practice questions, flashcards and videos to support your Certified Information Systems Auditor exam preparation.",
    keywords:
      "free CISA resources, CISA practice questions, CISA flashcards, CISA study material, ISACA CISA prep",
    canonicalPath: "/cisa-free-resources",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/cisa-free-resources",
        "Free CISA Study Material, Practice Questions & Resources",
        "Explore free CISA study material, domain-wise practice questions, flashcards and videos to support your Certified Information Systems Auditor exam preparation.",
      ),
    ],
  },
  "/corporate-training": {
    title: "Corporate Internal Audit Training & Risk Management | AIA",
    description:
      "Build team capabilities with corporate training in internal audit, fraud detection and risk management. Explore tailored learning programs for organisations.",
    keywords:
      "corporate audit training, risk management training, fraud detection for organizations",
    canonicalPath: "/corporate-training",
    schemas: [
      organizationSchema,
      localBusinessSchema,
      createWebPageSchema(
        "/corporate-training",
        "Corporate Internal Audit Training & Risk Management | AIA",
        "Build team capabilities with corporate training in internal audit, fraud detection and risk management. Explore tailored learning programs for organisations.",
      ),
    ],
  },
  "/enroll-now": {
    title: "Enroll in CIA, CFE, CAMS & CISA Courses | AIA",
    description:
      "Enrol in AIA’s CIA, CFE, CAMS and CISA certification training programs. Connect with the team for course details and enrolment assistance.",
    keywords:
      "enroll AIA, CIA enrollment, CFE enrollment, CAMS enrollment, audit certification admission",
    canonicalPath: "/enroll-now",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/enroll-now",
        "Enroll in CIA, CFE, CAMS & CISA Courses | AIA",
        "Enrol in AIA’s CIA, CFE, CAMS and CISA certification training programs. Connect with the team for course details and enrolment assistance.",
      ),
    ],
  },
  "/contact": {
    title: "Contact Academy of Internal Audit (AIA) | Get in Touch",
    description:
      "Contact Academy of Internal Audit for information about CIA, CFE, CAMS and CISA courses, enrolment, training support and certification preparation.",
    keywords:
      "contact AIA, Academy of Internal Audit phone, AIA email, audit training support",
    canonicalPath: "/contact",
    schemas: [
      organizationSchema,
      localBusinessSchema,
      createWebPageSchema(
        "/contact",
        "Contact Academy of Internal Audit (AIA) | Get in Touch",
        "Contact Academy of Internal Audit for information about CIA, CFE, CAMS and CISA courses, enrolment, training support and certification preparation.",
      ),
    ],
  },
  "/thank-you": {
    title: "Thank You for Choosing AIA | Your Journey Starts Here",
    description:
      "Thank you for contacting Academy of Internal Audit. Our team will connect with you shortly to assist with your CFE, CIA, CAMS, CISA certifications enquiries.",
    keywords:
      "thank you AIA, Academy of Internal Audit, CFE, CIA, CAMS, CISA certification enquiries",
    canonicalPath: "/thank-you",
    noIndex: true,
    robots: "noindex, nofollow",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/thank-you",
        "Thank You for Choosing AIA | Your Journey Starts Here",
        "Thank you for contacting Academy of Internal Audit. Our team will connect with you shortly to assist with your CFE, CIA, CAMS, CISA certifications enquiries.",
      ),
    ],
  },
  "/policies": {
    title: "AIA Policies | Privacy, Refund & Course Policies",
    description:
      "Review Academy of Internal Audit policies, including privacy, refunds, payments, course access and student service guidelines.",
    keywords: "AIA policies, privacy policy, refund policy",
    canonicalPath: "/policies",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/policies",
        "AIA Policies | Privacy, Refund & Course Policies",
        "Review Academy of Internal Audit policies, including privacy, refunds, payments, course access and student service guidelines.",
      ),
    ],
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | Academy of Internal Audit",
    description:
      "Read the terms and conditions governing AIA courses and services, including enrolment, payments, course access and applicable user responsibilities.",
    keywords: "AIA terms and conditions, course usage policy",
    canonicalPath: "/terms-and-conditions",
    schemas: [
      organizationSchema,
      createWebPageSchema(
        "/terms-and-conditions",
        "Terms & Conditions | Academy of Internal Audit",
        "Read the terms and conditions governing AIA courses and services, including enrolment, payments, course access and applicable user responsibilities.",
      ),
    ],
  },
};

export const ROUTE_FAQ_MAP: Record<string, string> = {
  "/": "home",
  "/cfe-curriculum": "cfe-curriculum",
  "/cams": "cams",
  "/cia-challenge-curriculum": "cia-challenge-curriculum",
  "/cia-curriculum": "cia-curriculum",
  "/cisa": "cisa",
};

/**
 * Breadcrumb hierarchy for every static route. Course pages use their actual
 * Course schema names since no dedicated `/courses` hub page exists.
 */
export const ROUTE_BREADCRUMBS: Record<
  string,
  Array<{ name: string; path: string }>
> = {
  "/": [{ name: "Home", path: "/" }],
  "/about-aia": [
    { name: "Home", path: "/" },
    { name: "About AIA", path: "/about-aia" },
  ],
  "/cfe-curriculum": [
    { name: "Home", path: "/" },
    {
      name: COURSE_SCHEMAS["/cfe-curriculum"].name,
      path: "/cfe-curriculum",
    },
  ],
  "/cia-curriculum": [
    { name: "Home", path: "/" },
    {
      name: COURSE_SCHEMAS["/cia-curriculum"].name,
      path: "/cia-curriculum",
    },
  ],
  "/cia-challenge-curriculum": [
    { name: "Home", path: "/" },
    {
      name: COURSE_SCHEMAS["/cia-challenge-curriculum"].name,
      path: "/cia-challenge-curriculum",
    },
  ],
  "/cams": [
    { name: "Home", path: "/" },
    { name: COURSE_SCHEMAS["/cams"].name, path: "/cams" },
  ],
  "/cisa": [
    { name: "Home", path: "/" },
    { name: COURSE_SCHEMAS["/cisa"].name, path: "/cisa" },
  ],
  "/blogs": [
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
  ],
  "/alumni-network": [
    { name: "Home", path: "/" },
    { name: "Alumni Network", path: "/alumni-network" },
  ],
  "/fillter": [
    { name: "Home", path: "/" },
    { name: "Alumni Network", path: "/alumni-network" },
    { name: "Alumni Directory", path: "/fillter" },
  ],
  "/filter": [
    { name: "Home", path: "/" },
    { name: "Alumni Network", path: "/alumni-network" },
    { name: "Alumni Directory", path: "/fillter" },
  ],
  "/aia-times": [
    { name: "Home", path: "/" },
    { name: "AIA Times", path: "/aia-times" },
  ],
  "/aia-times/flip-book": [
    { name: "Home", path: "/" },
    { name: "AIA Times", path: "/aia-times" },
    { name: "Flip Book", path: "/aia-times/flip-book" },
  ],
  "/cfe-free-resources": [
    { name: "Home", path: "/" },
    { name: "CFE Free Resources", path: "/cfe-free-resources" },
  ],
  "/cia-free-resources": [
    { name: "Home", path: "/" },
    { name: "CIA Free Resources", path: "/cia-free-resources" },
  ],
  "/cams-free-resources": [
    { name: "Home", path: "/" },
    { name: "CAMS Free Resources", path: "/cams-free-resources" },
  ],
  "/cisa-free-resources": [
    { name: "Home", path: "/" },
    { name: "CISA Free Resources", path: "/cisa-free-resources" },
  ],
  "/corporate-training": [
    { name: "Home", path: "/" },
    { name: "Corporate Training", path: "/corporate-training" },
  ],
  "/enroll-now": [
    { name: "Home", path: "/" },
    { name: "Enroll Now", path: "/enroll-now" },
  ],
  "/contact": [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ],
  "/thank-you": [
    { name: "Home", path: "/" },
    { name: "Thank You", path: "/thank-you" },
  ],
  "/policies": [
    { name: "Home", path: "/" },
    { name: "Policies", path: "/policies" },
  ],
  "/terms-and-conditions": [
    { name: "Home", path: "/" },
    { name: "Terms and Conditions", path: "/terms-and-conditions" },
  ],
};
