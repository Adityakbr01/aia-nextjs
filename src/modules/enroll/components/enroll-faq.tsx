"use client";
import { BASE_URL } from "@/api/base-url";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import FaqSection from "@/components/common/faq-section";

const EnrollFaq = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["aia-faq"],
    queryFn: async () => {
      const res = await axios.get(`${BASE_URL}/api/getFAQbySlug/Enroll-Now`);
      return res.data;
    },
  });

  const faqHeading = data?.data?.[0]?.faq_heading;

  const faqItems =
    data?.data?.map((item: any, index: any) => ({
      id: `item-${index + 1}`,
      question: item.faq_que,
      answer: item.faq_ans,
    })) || [];



  if (isLoading) {
    return (
      <div className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading FAQs...</div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center text-red-500">Error loading FAQs</div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4">
      <FaqSection title={faqHeading} faqs={faqItems} />
    </div>
  );
};

export default EnrollFaq;
