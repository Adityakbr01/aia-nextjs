"use client";
import { BASE_URL } from "@/api/base-url";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useEffect, useRef, useState, type CSSProperties } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import OptimizedImage from "@/components/common/optmized-image";
import SectionHeadingH1 from "@/components/SectionHeading/SectionHeadingH1";
import { normalizeExternalUrl } from "@/seo/route-path";

export function TestimonialCardCourse({
  author,
  href,
  alt,
  className,
  target,
  tabIndex,
}: any) {
  const Card = href ? "a" : "div";

  return (
    <Card
      {...(href
        ? {
            href,
            target: target || "_blank",
            rel: "noopener noreferrer nofollow",
            tabIndex,
          }
        : {})}
      className={cn(
        "flex flex-col rounded-lg relative group",
        "text-start",
        "hover:from-muted/60 hover:to-muted/20",
        "max-w-[320px] sm:max-w-[320px]",
        "transition-all duration-300",
        "h-50 w-[320px]",
        href ? "cursor-pointer" : "cursor-default",
        className,
      )}
    >
      <div className="h-full w-full flex items-center justify-center">
        {author?.avatar ? (
          <OptimizedImage
            src={author.avatar}
            alt={alt || "Certificate Image"}
            title={alt || "Certificate Image"}
            className="w-full h-full object-contain rounded-md"
            imageKind="story"
            sizes="(min-width: 768px) 320px, 100vw"
            width={320}
            height={200}
            loading="lazy"
          />
        ) : null}
      </div>
    </Card>
  );
}

const PassoutResult = () => {
  const {
    data: certificatesData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["passout-certificates"],
    queryFn: async () => {
      const res = await axios.get(`${BASE_URL}/api/getAllPassoutCertificate`);
      return res.data;
    },
  });

  const testimonials = React.useMemo(() => {
    if (!certificatesData?.data) return [];

    const certificateImageUrlObj = certificatesData.image_url?.find(
      (item: any) => item.image_for === "Student",
    );
    const certificateImageUrl = certificateImageUrlObj?.image_url || "";

    return certificatesData.data.map((certificate: any) => ({
      author: {
        avatar: `${certificateImageUrl}${certificate.student_certificate_image}`,
      },
      href: normalizeExternalUrl(certificate.student_linkedin_link),
      alt: certificate.student_certificate_image_alt || "Certificate Image",
      target: "_blank",
    }));
  }, [certificatesData]);
  const marqueeRef = useRef<any>(null);
  const [duration, setDuration] = useState(40);
  useEffect(() => {
    if (!marqueeRef.current) return;

    const width = marqueeRef.current.scrollWidth;

    const SPEED = 140;

    const calculatedDuration = width / SPEED;

    // console.log("Certificates count:", testimonials.length);
    // console.log("Marquee width:", width);
    // console.log("Calculated Duration:", calculatedDuration);

    setDuration(calculatedDuration);
  }, [testimonials]);
  if (isLoading) {
    return (
      <div className="relative w-full py-12 sm:py-24 md:py-32">
        <div className="mx-auto max-w-container flex flex-col items-center gap-4 text-center sm:gap-16">
          <div className="px-4">
            <SectionHeadingH1
              title="Meet the AIA-Certified Professionals Worldwide"
              description="Tap on any certificate to learn about their certification journey, explore their LinkedIn profiles, and connect with professionals who advanced their careers through AIA’s global programs."
              align="center"
            />
          </div>
          <div className="flex flex-col items-center gap-4 px-4 sm:gap-8">
            <Skeleton height={20} width={200} className="mx-auto" />
          </div>
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
            <div className="flex overflow-hidden p-2 gap-4 flex-row">
              {[...Array(6)].map((_: any, index: any) => (
                <div key={index} className="w-[320px] h-50">
                  <Skeleton height={200} width={320} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="relative w-full py-12 sm:py-24 md:py-32">
        <div className="mx-auto max-w-container flex flex-col items-center gap-4 text-center sm:gap-16">
          <div className="text-red-500">
            Error loading certificates. Please try again later.
          </div>
        </div>
      </div>
    );
  }

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div>
      <section className="py-12 px-0">
        <div className="mx-auto flex max-w-340 flex-col items-center gap-4 text-center sm:gap-16">
          <div className="px-4 ">
            <SectionHeadingH1
              title="Meet the AIA-Certified Professionals Worldwide"
              description="Tap on any certificate to learn about their certification journey, explore their LinkedIn profiles, and connect with professionals who advanced their careers through AIA’s global programs."
              align="center"
            />
          </div>
          {/* <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
            <div
              className="group flex overflow-hidden p-2 [--gap:1rem] gap-(--gap) flex-row"
              style={{ ["--duration"]: `${duration}s` } as CSSProperties}
            >
              {" "}
              <div className="flex shrink-0 justify-around gap-(--gap) animate-marquee flex-row group-hover:paused">
                {testimonials.map((testimonial, i) => (
                  <TestimonialCardCourse
                    key={`first-${i}`}
                    author={testimonial.author}
                    href={testimonial.href}
                    alt={testimonial.alt}
                    target={testimonial.target}
                  />
                ))}
              </div>
              <div
                className="flex shrink-0 justify-around gap-(--gap) animate-marquee flex-row group-hover:paused"
                aria-hidden="true"
              >
                {testimonials.map((testimonial, i) => (
                  <TestimonialCardCourse
                    key={`second-${i}`}
                    author={testimonial.author}
                    href={testimonial.href}
                    alt={testimonial.alt}
                    target={testimonial.target}
                    tabIndex={-1}
                  />
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-48 bg-linear-to-r from-background sm:block" />
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-48 bg-linear-to-l from-background sm:block" />
          </div> */}
          <div className="relative flex w-full overflow-hidden">
            <div
              className="group flex gap-4"
              style={{ ["--duration"]: `${duration}s` } as CSSProperties}
            >
              {/* FIRST SET */}
              <div
                ref={marqueeRef}
                className="flex shrink-0 gap-4 animate-marquee group-hover:paused"
              >
                {testimonials.map((testimonial: any, i: any) => (
                  <TestimonialCardCourse
                    key={`first-${i}`}
                    author={testimonial.author}
                    href={testimonial.href}
                    alt={testimonial.alt}
                    target={testimonial.target}
                  />
                ))}
              </div>

              {/* DUPLICATE SET */}
              <div
                className="flex shrink-0 gap-4 animate-marquee group-hover:paused"
                aria-hidden="true"
              >
                {testimonials.map((testimonial: any, i: any) => (
                  <TestimonialCardCourse
                    key={`second-${i}`}
                    author={testimonial.author}
                    href={testimonial.href}
                    alt={testimonial.alt}
                    target={testimonial.target}
                    tabIndex={-1}
                  />
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-48 bg-linear-to-r from-background sm:block" />
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-48 bg-linear-to-l from-background sm:block" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PassoutResult;
