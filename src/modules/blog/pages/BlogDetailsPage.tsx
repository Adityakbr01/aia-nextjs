"use client";
import { BASE_URL } from "@/api/base-url";
import { isConfirmedFormSuccess, redirectToThankYou } from "@/lib/thankYou";
import BlogFaq from "@/modules/blog/components/blog-faq";
import axios from "axios";
import { ArrowLeft, Calendar, Clock, Image as ImageIcon, User } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ElementType } from "react";
import { useNavigate, useParams } from "@/lib/router-shim";
import { useQuery } from "@tanstack/react-query";
import { ShareButtons } from "@/modules/blog/pages/ShareButton";
import OptimizedImage from "@/components/common/optmized-image";
import { normalizeHtmlInternalLinks } from "@/seo/route-path";

/**
 * @file src/pages/Blog/blog-details.jsx
 * @description Dynamic Blog Details Page displaying article body, table of contents, author/date
 * metadata, newsletter opt-in, FAQs, related articles, and recent passout student carousel.
 *
 * @why-useQuery
 * Previously, this component fetched data inside a client-side `useEffect` hook. During SSG/SSR
 * build time, `useEffect` does NOT execute! As a result, the server pre-renderer was forced to emit
 * an empty loading skeleton. By switching to `@tanstack/react-query` (`useQuery`), the component
 * checks the `queryClient` cache on initial render. In `src/prerender.tsx`, we pre-populate
 * `['blog-details', slug]` synchronously using data fetched by `loadDynamicData()`. This allows
 * the pre-renderer to emit the complete 160KB+ HTML document with full article paragraphs, headings,
 * and FAQs for instant search engine indexing. On the client, React Query hydrates seamlessly without
 * showing any loading flash.
 */

const FALLBACK_IMAGE_PATH = "/no-image.svg";

const getRemoteImageUrl = (baseUrl: any, imageName: any, fallback = FALLBACK_IMAGE_PATH) =>
  baseUrl && imageName ? `${baseUrl}${imageName}` : fallback;

const handleImageFallback = (event: any) => {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied === "true") return;
  image.dataset.fallbackApplied = "true";
  image.src = FALLBACK_IMAGE_PATH;
};

// Article bodies occasionally contain their own <h1>. The page title is the
// single H1 for the document, so demote body headings to H2 at render time.
// Article bodies occasionally contain their own <h1>. The page title is the
// single H1 for the document, so demote body headings to H2 at render time.
// Also harden external links with target="_blank" to ensure rel="noopener noreferrer"
// is present, mitigating reverse tabnabbing and window.opener security vulnerabilities.
const demoteBodyHeadings = (html: any) =>
  String(html || "")
    .replace(/<h1(\s|>)/gi, "<h2$1")
    .replace(/<\/h1>/gi, "</h2>")
    .replace(/<a\b([^>]*target=["']_blank["'][^>]*)>/gi, (match: any) => {
      if (/rel=["'][^"']*(noopener|noreferrer)[^"']*["']/i.test(match)) {
        return match;
      }
      return match.replace(/<a\b/i, '<a rel="noopener noreferrer"');
    });

const normalizeHeadingText = (value: any) =>
  String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

// Some API responses contain the same article subsection more than once, or
// include a composite subsection whose HTML repeats several other sections.
// Keep the first copy and omit the composite duplicate from the page outline.
const getUniqueBlogSections = (sections : any = []) => {
  const seen = new Set();
  const sectionHeadings = new Set(
    sections.map((section: any) => normalizeHeadingText(section.blog_sub_heading)),
  );

  return sections.filter((section: any) => {
    const key = `${String(section.blog_sub_heading || "").trim()}\u0000${String(
      section.blog_sub_description || "",
    ).trim()}`;

    if (seen.has(key)) return false;
    seen.add(key);

    const repeatedNestedHeadings = new Set(
      [...String(section.blog_sub_description || "").matchAll(
        /<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi,
      )]
        .map((match: any) => normalizeHeadingText(match[1]))
        .filter(
          (heading: any) =>
            heading &&
            heading !== normalizeHeadingText(section.blog_sub_heading) &&
            sectionHeadings.has(heading),
        ),
    );

    if (repeatedNestedHeadings.size >= 2) return false;
    return true;
  });
};

const BlogDetails = () => {
  const { id } = useParams();
  const isScrollingProgrammatically = useRef(false);
  const scrollTimeout = useRef<any>(null);

  /**
   * TanStack React Query hook for fetching article details.
   * During build-time SSG, data is pre-populated in queryClient by `prerender.tsx`,
   * so `blogResponse` is immediately available without any network delay or loading skeleton.
   */
  const { data: blogResponse, isLoading: queryLoading } = useQuery({
    queryKey: ["blog-details", id],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/getBlogbySlug/${id}`);
      return response.data;
    },
    enabled: !!id,
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const blog = blogResponse?.data || null;
  const relatedBlogs = blogResponse?.related_blogs || [];
  const students = blogResponse?.student || [];
  const faq = useMemo(() => blogResponse?.faq || [], [blogResponse?.faq]);
  const blogSections = useMemo(
    () => getUniqueBlogSections(blog?.web_blog_subs || []),
    [blog?.web_blog_subs],
  );
  const imageBaseUrl =
    blogResponse?.image_url?.find((item: any) => item.image_for === "Blog")?.image_url || "";
  const studentImageBaseUrl =
    blogResponse?.image_url?.find((item: any) => item.image_for === "Student")?.image_url || "";
  const loading = queryLoading && !blog;
  const [activeSection, setActiveSection] = useState(0);
  const sectionRefs = useRef<any[]>([]);
  const [currentStudentIndex, setCurrentStudentIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [subscriptionStatus, setSubscriptionStatus] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const navigate = useNavigate();

  const faqItems = useMemo(
    () =>
      faq?.map((item: any, index: any) => ({
        id: `item-${index + 1}`,
        question: item.faq_que,
        answer: item.faq_ans,
      })) || [],
    [faq],
  );


  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingProgrammatically.current) return;

      const headerOffset = 120;
      let closestIndex = 0;
      let closestDistance = Infinity;

      sectionRefs.current.forEach((section: any, index: any) => {
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top - headerOffset);

        if (distance < closestDistance && rect.bottom > headerOffset) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveSection(closestIndex);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [blog]);
  useEffect(() => {
    return () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);


  const faqHeading = faq?.[0]?.faq_heading || "FAQs";


  const handleSubscribe = async (e: any) => {
    e.preventDefault();

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setSubscriptionStatus("Please enter a valid email address");
      setTimeout(() => setSubscriptionStatus(""), 3000);
      return;
    }

    setIsSubscribing(true);
    setSubscriptionStatus("");

    try {
      const response = await axios.post(
        `${BASE_URL}/api/create-newslettersubscription`,
        {
          newsletter_email: email,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        },
      );

      if (isConfirmedFormSuccess(response)) {
        setSubscriptionStatus(
          response.data.msg || "Successfully subscribed! Thank you.",
        );
        setEmail("");
        redirectToThankYou(navigate);
      } else {
        setSubscriptionStatus(
          response.data.message || "Subscription failed. Please try again.",
        );
      }
    } catch (error: any) {
      console.error("Subscription error:", error);
      if (error.response) {
        setSubscriptionStatus(
          error.response.data.message ||
          error.response.data.error ||
          "Subscription failed. Please try again.",
        );
      } else if (error.request) {
        setSubscriptionStatus("Network error. Please check your connection.");
      } else {
        setSubscriptionStatus("An error occurred. Please try again.");
      }
    } finally {
      setIsSubscribing(false);
      setTimeout(() => setSubscriptionStatus(""), 5000);
    }
  };

  const scrollToSection = (index: any, e: any) => {
    e.stopPropagation();

    if (isScrollingProgrammatically.current) return;

    setActiveSection(index);

    isScrollingProgrammatically.current = true;
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    const element = sectionRefs.current[index];
    if (!element) return;

    const headerOffset = 120;
    const elementPosition =
      element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({ top: offsetPosition, behavior: "smooth" });

    scrollTimeout.current = setTimeout(() => {
      isScrollingProgrammatically.current = false;
    }, 800);
  };
  useEffect(() => {
    if (students.length > 1) {
      const interval = setInterval(() => {
        setCurrentStudentIndex((prevIndex: any) =>
          prevIndex === students.length - 1 ? 0 : prevIndex + 1,
        );
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [students.length]);

  const nextStudent = () => {
    setCurrentStudentIndex((prevIndex: any) =>
      prevIndex === students.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevStudent = () => {
    setCurrentStudentIndex((prevIndex: any) =>
      prevIndex === 0 ? students.length - 1 : prevIndex - 1,
    );
  };

  const formatDate = (dateString: any) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";
    const day = date.getDate();
    const month = date.toLocaleDateString("en-US", { month: "short" });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const getCourseColor = (course: string) => {
    const colors: Record<string, string> = {
      CIA: "bg-[#F3831C]/20 text-[#F3831C] border-[#F3831C]/30",
      CAMS: "bg-[#F3831C]/20 text-[#F3831C] border-[#F3831C]/30",
      CFE: "bg-[#F3831C]/20 text-[#F3831C] border-[#F3831C]/30",
      default: "bg-[#0F3652]/10 text-[#0F3652] border-[#0F3652]/20",
    };
    return colors[course] || colors.default;
  };

  const handleRelatedBlogClick = (slug: any) => {
    navigate(`/blogs/${slug}`);
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    navigate("/blogs");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-12">
        <div className="max-w-340 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-[#0F3652]/10 rounded w-1/4 mb-8"></div>
            <div className="h-64 bg-[#0F3652]/10 rounded"></div>
            <div className="space-y-4">
              <div className="h-6 bg-[#0F3652]/10 rounded w-3/4"></div>
              <div className="h-4 bg-[#0F3652]/10 rounded w-full"></div>
              <div className="h-4 bg-[#0F3652]/10 rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white py-12">
        <div className="max-w-340 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-[#0F3652] mb-4">
            Blog not found
          </h1>
          <button
            onClick={goBack}
            className="inline-flex items-center gap-2 text-[#0F3652] hover:text-[#0F3652] font-medium "
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blogs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-340 mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={goBack}
          className="inline-flex items-center gap-2 text-[#0F3652] hover:text-[#0F3652] mb-8 font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blogs
        </button>

        <header className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <div className="flex flex-col h-full">
              {blog.blog_course && (
                <span
                  className={`inline-block ${getCourseColor(
                    blog.blog_course,
                  )} text-sm font-medium px-3 py-1.5 rounded border mb-4 w-fit`}
                >
                  {blog.blog_course}
                </span>
              )}

              <h1 className="text-3xl md:text-4xl font-bold text-[#0F3652] mb-4">
                {blog.blog_heading || blog.blog_title || "AIA Blog"}
              </h1>

              {blog.blog_short_description && (
                <p className="text-lg text-[#0F3652] mb-6">
                  {blog.blog_short_description}
                </p>
              )}

              {/* DATE SECTION AT BOTTOM */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[#0F3652] text-sm mt-auto">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>
                    Published:{" "}
                    <time dateTime={blog.blog_created}>
                      {formatDate(blog.blog_created)}
                    </time>
                  </span>
                  <span className="hidden sm:inline w-1 h-1 rounded-full bg-[#0F3652]/30 ml-1"></span>
                </div>

                {blog.updated_at && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Last Updated:{" "}
                      <time dateTime={blog.updated_at}>
                        {formatDate(blog.updated_at)}
                      </time>
                    </span>
                    <span className="hidden sm:inline w-1 h-1 rounded-full bg-[#0F3652]/30 ml-1"></span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>5 min read</span>
                  <span className="hidden sm:inline w-1 h-1 rounded-full bg-[#0F3652]/30 ml-1"></span>
                </div>

                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Published by AIA</span>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE IMAGE */}
            <div className="h-full">
              <div className="relative h-full rounded-md overflow-hidden">
                {blog.blog_images ? (
                  <img
                    src={getRemoteImageUrl(imageBaseUrl, blog.blog_images)}
                    alt={blog.blog_images_alt || blog.blog_heading} title={blog.blog_images_alt || blog.blog_heading}
                    className="w-full h-full object-contain"
                    onError={handleImageFallback}
                    loading="eager"
                    fetchPriority="high"
                    width={1200}
                    height={675}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                    <ImageIcon className="h-12 w-12 text-[#0F3652] mb-2" />
                    <p className="text-sm text-[#0F3652]">Blog Image</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {blogSections.length > 0 && (
            <aside className="lg:w-1/4">
              <div className="sticky top-28">
                <nav
                  className="bg-[#0F3652]/5 rounded-md p-4 border border-[#0F3652]/20 overflow-y-auto"
                  style={{ maxHeight: "calc(100vh - 25rem)" }}
                >
                  <p className="font-semibold text-[#0F3652] mb-1 pb-1 border-b">
                    Table of Contents
                  </p>
                  <ul className="space-y-1">
                    {blogSections.map((sub: any, index: any) => (
                      <li key={sub.id}>
                        <button
                          onClick={(e: any) => scrollToSection(index, e)}
                          className={`w-full text-left p-1 rounded text-sm transition-colors ${activeSection === index
                              ? "bg-[#F3831C]/10 text-[#F3831C] border-l-4 border-[#F3831C]"
                              : "text-[#0F3652] hover:bg-[#0F3652]/5"
                            }`}
                        >
                          {sub.blog_sub_heading || `Section ${index + 1}`}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="max-w-md mx-auto p-1 space-y-4 hidden lg:block">
                  <div className="space-y-2">
                    <p className="text-xl font-medium text-[#0F3652]">
                      Subscribe to Newsletter
                    </p>

                    <form onSubmit={handleSubscribe} className="space-y-3">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e: any) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-[#0F3652]/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#F3831C] focus:border-transparent text-[#0F3652] placeholder-[#0F3652]/50"
                        required
                      />

                      <button
                        type="submit"
                        disabled={isSubscribing}
                        className={`w-full py-3 ${isSubscribing
                            ? "bg-[#F3831C]/70"
                            : "bg-[#F3831C] hover:bg-[#F3831C]/90"
                          } text-white font-semibold rounded-2xl transition-colors disabled:cursor-not-allowed`}
                      >
                        {isSubscribing ? "Subscribing..." : "Subscribe"}
                      </button>
                    </form>

                    {subscriptionStatus && (
                      <div
                        className={`text-sm ${subscriptionStatus.includes("Success")
                            ? "text-[#F3831C]"
                            : "text-[#F3831C]"
                          } font-medium text-center`}
                      >
                        {subscriptionStatus}
                      </div>
                    )}
                  </div>

                  <ShareButtons />
                </div>
              </div>
            </aside>
          )}

          <main
            className={`
            ${blogSections.length > 0 ? "lg:w-3/4" : "w-full"} 
            ${blogSections.length > 0 && relatedBlogs.length > 0
                ? "lg:w-2/4"
                : ""
              }
          `}
          >
            {blogSections.length > 0 ? (
              <div className="space-y-12">
                {blogSections.map((sub: any, index: any) => {
                  const allowedTags = ["h2", "h3", "h4", "h5", "h6", "p"];

                  const tag = sub.blog_sub_heading_tag?.toLowerCase();
                  const tagName = allowedTags.includes(tag ?? "") ? (tag as string) : "h2";
                  const HeadingTag = tagName as ElementType;

                  const sizeClasses = {
                    h1: "text-3xl font-bold",
                    h2: "text-2xl font-bold",
                    h3: "text-xl font-bold",
                    h4: "text-lg font-medium",
                    h5: "text-base font-medium",
                    h6: "text-sm font-medium",
                    p: "text-base font-normal",
                  };

                  return (
                    <article
                      key={sub.id}
                      id={`section-${index}`}
                      ref={(el: any) => (sectionRefs.current[index] = el)}
                      className="scroll-mt-[120px]"
                    >
                      <HeadingTag
                        className={`${sizeClasses[tagName as keyof typeof sizeClasses]
                          } mb-6 text-[#0F3652] ${HeadingTag !== "p" ? "pb-3 border-b" : ""
                          }`}
                      >
                        {sub.blog_sub_heading || `Section ${index + 1}`}
                      </HeadingTag>

                      <div className="prose prose-gray max-w-none">
                        <div
                          className="ck-content"
                          dangerouslySetInnerHTML={{
                            __html: normalizeHtmlInternalLinks(demoteBodyHeadings(sub.blog_sub_description)),
                          }}
                        />
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-[#0F3652]">
                No content available for this blog.
              </div>
            )}
            <BlogFaq title={faqHeading} faqs={faqItems} />
          </main>

          {/* {blog.web_blog_subs?.length > 0 && (
            <aside className="lg:w-1/4">
              <div className="sticky top-26">
                
                {relatedBlogs.length > 0 && (
                  <section className="border-[#0F3652]/20 ">
                    <div className="mb-2">
                      <h3 className="text-2xl font-bold text-[#0F3652]">
                        Related Articles
                      </h3>
                      <p className="text-[#0F3652] ">
                        You might also be interested in these articles
                      </p>
                    </div>

                    <div className="grid gap-2">
                      {relatedBlogs.map((relatedBlog) => (
                        <div
                          key={relatedBlog.id}
                          onClick={() =>
                            handleRelatedBlogClick(relatedBlog.blog_slug)
                          }
                          className="flex gap-2 p-1 border border-[#0F3652]/20 rounded-md hover:border-[#F3831C] cursor-pointer transition-all group"
                        >
                          <div className="w-16 h-16 shrink-0 overflow-hidden rounded-md bg-[#0F3652]/10">
                                <img
                                  src={getRemoteImageUrl(
                                    imageBaseUrl,
                                    relatedBlog.blog_images,
                                  )}
                                  alt={
                                    relatedBlog.blog_images_alt ||
                                    relatedBlog.blog_heading
                                  } title={
                                    relatedBlog.blog_images_alt ||
                                    relatedBlog.blog_heading
                                  }
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  onError={handleImageFallback}
                                  loading="lazy"
                                  width={64}
                                  height={64}
                                />
                          </div>

                          <div className="flex flex-col justify-between flex-1">
                            <div>
                              <h4 className="text-base font-semibold text-[#0F3652] line-clamp-2 group-hover:text-[#F3831C]">
                                {relatedBlog.blog_heading}
                              </h4>
                            </div>

                            <div className="flex items-center gap-4 text-[#0F3652] text-xs mt-1">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatDate(relatedBlog.blog_created)}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {students.length > 0 && (
                  <div className="mt-6 bg-[#0F3652]/5 rounded-lg p-2 border border-[#0F3652]/20">
                    <h3 className="font-semibold text-[#0F3652] mb-2">
                      {" "}
                      Recently Passed Out Students
                    </h3>

                    <div className="relative group">
                      <div className="overflow-hidden rounded-xl ">
                        <div
                          className="flex transition-transform duration-700 ease-out"
                          style={{
                            transform: `translateX(-${
                              currentStudentIndex * 100
                            }%)`,
                          }}
                        >
                          {students.map((student, index) => (
                            <div key={index} className="min-w-full">
                              <div className="relative h-auto overflow-hidden rounded-xl">
                                <img
                                  src={`${studentImageBaseUrl}${student.student_image}`}
                                  alt={
                                    student.student_image_alt ||
                                    student.student_name
                                  } title={
                                    student.student_image_alt ||
                                    student.student_name
                                  }
                                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                                  onError={(e) => {
                                    e.target.src = `${IMAGE_PATH}/no_image.jpg`;
                                  }}
                                  loading="lazy"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-transparent"></div>

                                <div className="absolute bottom-0 left-0 right-0 p-5 transition-opacity duration-300 group-hover:opacity-0">
                                  <div className="flex flex-col items-center text-center">
                                    <h4 className="font-semibold text-white text-xl mb-2">
                                      {student.student_name}
                                    </h4>
                                  </div>
                                </div>

                                {student.student_course && (
                                  <span
                                    className={` absolute top-0 right-0 ${getCourseColor(
                                      student.student_course
                                    )} text-sm font-medium px-4 py-1.5  rounded-bl-md   border-0`}
                                  >
                                    {student.student_course}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {students.length > 1 && (
                        <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="flex items-center justify-between">
                            <button
                              onClick={prevStudent}
                              className="bg-black/60 hover:bg-black/80 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center transition-all hover:scale-110"
                              aria-label="Previous student"
                            >
                              <ArrowLeft className="w-4 h-4 text-white" />
                            </button>

                            <button
                              onClick={nextStudent}
                              className="bg-black/60 hover:bg-black/80 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center transition-all hover:scale-110"
                              aria-label="Next student"
                            >
                              <ArrowLeft className="w-4 h-4 text-white rotate-180" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          )} */}
          {blog.web_blog_subs?.length > 0 && (
            <aside className="w-full lg:w-1/4">
              <div className="lg:sticky lg:top-26">
                {/* Related Articles + Students: 2 col on md, 1 col on sm/lg */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
                  {/* Related Articles */}
                  {relatedBlogs.length > 0 && (
                    <section className="border-[#0F3652]/20">
                      <div className="mb-2">
                        <h3 className="text-xl sm:text-2xl font-bold text-[#0F3652]">
                          Related Articles
                        </h3>
                        <p className="text-[#0F3652] text-sm sm:text-base">
                          You might also be interested in these articles
                        </p>
                      </div>

                      <div className="grid gap-2">
                        {relatedBlogs.map((relatedBlog: any) => (
                          <div
                            key={relatedBlog.id}
                            onClick={() =>
                              handleRelatedBlogClick(relatedBlog.blog_slug)
                            }
                            className="flex gap-2 p-1 border border-[#0F3652]/20 rounded-md hover:border-[#F3831C] cursor-pointer transition-all group"
                          >
                            <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 overflow-hidden rounded-md bg-[#0F3652]/10">
                              <img
                                src={getRemoteImageUrl(
                                  imageBaseUrl,
                                  relatedBlog.blog_images,
                                )}
                                alt={
                                  relatedBlog.blog_images_alt ||
                                  relatedBlog.blog_heading
                                } title={
                                  relatedBlog.blog_images_alt ||
                                  relatedBlog.blog_heading
                                }
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                onError={handleImageFallback}
                                loading="lazy"
                                width={64}
                                height={64}
                              />
                            </div>

                            <div className="flex flex-col justify-between flex-1 min-w-0">
                              <h4 className="text-sm sm:text-base font-semibold text-[#0F3652] line-clamp-2 group-hover:text-[#F3831C]">
                                {relatedBlog.blog_heading}
                              </h4>
                              <div className="flex items-center gap-4 text-[#0F3652] text-xs mt-1">
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {formatDate(relatedBlog.blog_created)}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Students Carousel */}
                  {students.length > 0 && (
                    <div className="bg-[#0F3652]/5 rounded-lg p-2 border border-[#0F3652]/20">
                      <h3 className="font-semibold text-[#0F3652] mb-2">
                        Recently Passed Out Students
                      </h3>

                      <div className="relative group w-full">
                        <div className="overflow-hidden rounded-xl">
                          <div
                            className="flex transition-transform duration-700 ease-out"
                            style={{
                              transform: `translateX(-${currentStudentIndex * 100
                                }%)`,
                            }}
                          >
                            {students.map((student: any, index: any) => (
                              <div key={index} className="min-w-full">
                                <div className="relative w-full aspect-[3/4] sm:aspect-square overflow-hidden rounded-xl">
                                  <OptimizedImage
                                    src={getRemoteImageUrl(
                                      studentImageBaseUrl,
                                      student.student_image,
                                    )}
                                    alt={
                                      student.student_image_alt ||
                                      student.student_name
                                    }
                                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                                    priority={index === 0}
                                    onError={handleImageFallback}
                                    width={600}
                                    height={800}
                                  />

                                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />

                                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 transition-opacity duration-300 group-hover:opacity-0">
                                    <div className="flex flex-col items-center text-center">
                                      <h4 className="font-semibold text-white text-base sm:text-lg mb-1 line-clamp-2">
                                        {student.student_name}
                                      </h4>
                                    </div>
                                  </div>

                                  {student.student_course && (
                                    <span
                                      className={`absolute top-0 right-0 ${getCourseColor(
                                        student.student_course,
                                      )} text-xs sm:text-sm font-medium px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-bl-md border-0 max-w-[65%] truncate`}
                                    >
                                      {student.student_course}
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {students.length > 1 && (
                          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="flex items-center justify-between">
                              <button
                                onClick={prevStudent}
                                className="bg-black/60 hover:bg-black/80 backdrop-blur-sm rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center transition-all hover:scale-110"
                                aria-label="Previous student"
                              >
                                <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                              </button>

                              <button
                                onClick={nextStudent}
                                className="bg-black/60 hover:bg-black/80 backdrop-blur-sm rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center transition-all hover:scale-110"
                                aria-label="Next student"
                              >
                                <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 text-white rotate-180" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                {/* end inner grid */}
              </div>
            </aside>
          )}
          <div className="p-4 space-y-6 lg:hidden">
            <div className="bg-white rounded-2xl border border-[#0F3652]/10 p-6 shadow-sm">
              <p className="text-xl md:text-2xl font-semibold text-[#0F3652] mb-4">
                Subscribe to Newsletter
              </p>

              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="flex flex-col md:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e: any) => setEmail(e.target.value)}
                    className="flex-1 px-4 py-3 md:py-3.5 border border-[#0F3652]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F3831C] focus:border-transparent text-[#0F3652] placeholder-[#0F3652]/50 transition-all"
                    required
                  />

                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className={`md:w-auto md:px-8 py-3 md:py-3.5 ${isSubscribing
                        ? "bg-[#F3831C]/70"
                        : "bg-[#F3831C] hover:bg-[#F3831C]/90"
                      } text-white font-semibold rounded-xl transition-all disabled:cursor-not-allowed whitespace-nowrap shadow-md hover:shadow-lg`}
                  >
                    {isSubscribing ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Subscribing...
                      </span>
                    ) : (
                      "Subscribe"
                    )}
                  </button>
                </div>

                {subscriptionStatus && (
                  <div
                    className={`flex items-center justify-center gap-2 p-3 rounded-lg ${subscriptionStatus.includes("Success")
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                      } text-sm font-medium transition-all`}
                  >
                    {subscriptionStatus.includes("Success") ? (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    )}
                    {subscriptionStatus}
                  </div>
                )}
              </form>
            </div>

            {/* Share Buttons Section */}
            <div className="bg-white rounded-2xl border border-[#0F3652]/10 p-6 shadow-sm">
              <ShareButtons />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
