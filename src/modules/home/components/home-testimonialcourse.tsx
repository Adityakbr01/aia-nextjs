"use client";
import { cn } from "@/lib/utils";

export function TestimonialCardColor({
  author,
  href,
  alt,
  title,
  linkTitle,
  className,
  target,
  course,
  tabIndex,
}: any) {
  const Card = href ? "a" : "div";
  const getCourseName = (course: any) => {
    switch (course) {
      case "CFE":
        return "CFE";
      case "CIAC":
        return "CIA";
      case "CAMS":
        return "CAMS";
      default:
        return course;
    }
  };
  const getCourseStyles = (course: any) => {
    switch (course) {
      case "CFE":
        return "bg-[#F3831C]/15 text-[#F3831C]";
      case "CIAC":
        return "bg-[#0F3652]/15 text-[#0F3652]";
      case "CAMS":
        return "bg-[#16A34A]/15 text-[#16A34A]";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <Card
      {...(href
        ? {
          href,
          target: target || "_blank",
          rel: "noopener noreferrer nofollow",
          tabIndex,
          title: linkTitle || title || alt || "Certificate",
        }
        : {})}
      className={cn(
        "flex flex-col rounded-lg relative group",
        "border-2 border-[#F3831C] bg-white",
        "overflow-hidden",
        className
      )}
    >
      <div
        className={`absolute top-0 right-0 z-30 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-semibold ${getCourseStyles(
          course
        )}`}
      >
        {getCourseName(course)}
      </div>
      <div className="h-full w-full flex items-center justify-center overflow-hidden relative">
        {author?.avatar ? (
          <img
            src={author.avatar}
            alt={alt || "Certificate Image"}
            title={title || alt || "Certificate Image"}
            className="w-full h-full object-contain rounded-md"
            width={340}
            height={220}
            loading="lazy"
            decoding="async"
            onError={(e: any) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "https://aia.in.net/webapi/public/assets/images/no_image.jpg";
            }}
          />
        ) : null}
      </div>
    </Card>
  );
}
