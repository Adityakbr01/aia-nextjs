"use client";
import { BASE_URL } from "@/api/base-url";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import CourseAchiverCard from "@/modules/courses/components/common/course-achiver-card";
const CourseAchivers = ({ slug, title, description, titleClass, useMixed = false }: any) => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState<any[]>([]);

  // Explicit mixed mode (e.g. CISA free-resources) uses the homepage API
  // so the section shows a mixed set of students like the homepage.
  const isMixedRequested =
    useMixed || !slug || String(slug).toLowerCase() === "all";

  const courseQuery = useQuery({
    queryKey: ["achivers-passout-students", slug],
    queryFn: async () => {
      const res = await axios.get(
        `${BASE_URL}/api/getPassoutStudentbyCourse/${slug}`
      );
      return res.data;
    },
    enabled: !isMixedRequested,
  });

  // Homepage (mixed) API — same one used by HomePassout on the homepage.
  // Used directly when mixed is requested, or as a fallback when the
  // course-specific API returns no students (or errors) so the section
  // never goes missing.
  const needsFallback =
    !isMixedRequested &&
    !courseQuery.isLoading &&
    (courseQuery.isError ||
      !courseQuery.data?.data ||
      courseQuery.data.data.length === 0);

  const mixedQuery = useQuery({
    queryKey: ["home-passout-students"],
    queryFn: async () => {
      const res = await axios.get(`${BASE_URL}/api/getAllPassoutStudentsNew`);
      return res.data;
    },
    enabled: isMixedRequested || needsFallback,
  });

  const data = isMixedRequested
    ? mixedQuery.data
    : courseQuery.data?.data?.length
      ? courseQuery.data
      : mixedQuery.data;

  const isLoading = isMixedRequested
    ? mixedQuery.isLoading
    : courseQuery.isLoading || (needsFallback && mixedQuery.isLoading);
  const isError = isMixedRequested
    ? mixedQuery.isError
    : courseQuery.isError && mixedQuery.isError;

  useEffect(() => {
    if (data?.data) {
      const studentImageUrl =
        data.image_url?.find((img: any) => img.image_for === "Student")?.image_url ||
        "";

      const transformedData = data.data.map((student: any) => ({
        tempId: student.id,
        student_name: student.student_name,
        student_course: student.student_course,
        student_image_url: studentImageUrl + student.student_image,
        student_image_alt: student.student_image_alt,
        country_name: student.country_name,
        country_city: student.country_city,
        imgSrc: studentImageUrl + student.student_image,
        by: [student.student_name, student.country_name, student.country_city]
          .filter(Boolean)
          .join(", "),
      }));

      setTestimonialsList(transformedData);
    }
  }, [data]);

  const handleMove = (steps: any) => {
    if (testimonialsList.length === 0) return;

    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (isLoading) {
    return (
      <div
        className="relative w-full overflow-hidden bg-muted/30 flex items-center justify-center"
        style={{ height: 600 }}
      >
        <div className="text-lg">Loading achievers...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className="relative w-full overflow-hidden bg-muted/30 flex items-center justify-center"
        style={{ height: 600 }}
      >
        <div className="text-lg text-red-500">Failed to load achievers</div>
      </div>
    );
  }

  if (testimonialsList.length === 0) return null;
  return (
    <div
      className="relative w-full min-h-[800px] lg:min-h-screen overflow-hidden bg-muted/30 my-18"
      style={{ height: 600 }}
    >
      <div className="pt-8 px-4">
        <div>
          <SectionHeading
            title={title}
            titleClass={titleClass}
            description={description}
            align="center"
          />
        </div>
        {testimonialsList.map((testimonial: any, index: any) => {
          const position =
            testimonialsList.length % 2
              ? index - (testimonialsList.length + 1) / 2
              : index - testimonialsList.length / 2;
          return (
            <CourseAchiverCard
              key={testimonial.tempId}
              testimonial={testimonial}
              handleMove={handleMove}
              position={position}
              cardSize={cardSize}
            />
          );
        })}
      </div>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 mt-8">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-background border-2 border-border hover:bg-primary hover:text-primary-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-background border-2 border-border hover:bg-primary hover:text-primary-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

export default CourseAchivers;
