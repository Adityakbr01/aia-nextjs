"use client";
import React from "react";

import { BASE_URL } from "@/api/base-url";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { TestimonialsSectionCourse } from "@/modules/courses/components/common/testimonials-with-marquee-course";
import { getImageTitle, getLinkTitle } from "@/seo/link-titles";
const CourseYoutube = ({ courseSlug, title, description }: any) => {
  const {
    data: certificatesData,
    isLoading: isLoadingPassout,
    isError: isErrorPassout,
  } = useQuery({
    queryKey: ["youtube-testimonials"],
    queryFn: async () => {
      const res = await axios.get(
        `${BASE_URL}/api/getYoutubebyCourse/${courseSlug}`,
      );
      return res.data;
    },
  });

  const testimonials = React.useMemo(() => {
    if (!certificatesData?.data) return [];

    const studentImageBaseUrl =
      certificatesData.image_url?.find((item: any) => item.image_for === "Student")
        ?.image_url || "";

    const pageContext =
      courseSlug === "cfe"
        ? "cfe-curriculum"
        : courseSlug === "cia"
        ? "cia-curriculum"
        : courseSlug === "ciac"
        ? "cia-challenge-curriculum"
        : "";

    return certificatesData.data.map((item: any) => {
      const imgTitle = getImageTitle(
        item.student_youtube_image,
        item.student_name
          ? `${item.student_name} – Student Video Testimonial`
          : item.student_youtube_image_alt
      );
      const ytLinkTitle = getLinkTitle(item.student_youtube_link, {
        page: pageContext,
        studentName: item.student_name,
        defaultTitle: "Academy of Internal Audit – YouTube Video",
      });

      return {
        author: {
          name: item.student_name,
          avatar: `${studentImageBaseUrl}${item.student_youtube_image}`,
        },
        alt: item.student_youtube_image_alt || "Student Testimonial",
        title: imgTitle,
        linkTitle: ytLinkTitle,
        youtubeLink: item.student_youtube_link,
        course: item.student_course,
      };
    });
  }, [certificatesData, courseSlug]);

  if (isLoadingPassout) {
    return (
      <div className="relative w-full py-12 sm:py-24 md:py-32">
        <div className="mx-auto max-w-container flex flex-col items-center gap-4 text-center sm:gap-16">
          <div className="flex flex-col items-center gap-4 px-4 sm:gap-8">
            <Skeleton height={40} width={400} className="mx-auto" />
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

  if (isErrorPassout) {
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

  return (
    <TestimonialsSectionCourse
      title={title || "Meet Recently Qualified on YouTube"}
      testimonials={testimonials}
      sucessstory={true}
      description={description}
      border={true}
    />
  );
};

export default CourseYoutube;
