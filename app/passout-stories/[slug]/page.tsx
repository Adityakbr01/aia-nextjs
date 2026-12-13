import { notFound } from "next/navigation";
import PassoutStoriesSlug from "@/modules/alumni/components/passout-stories-slug";
import JsonLd from "@/seo/components/JsonLd";
import SeededPage from "../../_components/SeededPage";
import { storyMetadata } from "@/seo/server";
import { getStudentStoryBySlug } from "@/lib/api-server";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const storyResponse = await getStudentStoryBySlug(slug);
  const result = storyMetadata(slug, storyResponse);
  return result?.metadata || {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const storyResponse = await getStudentStoryBySlug(slug);
  if (!storyResponse?.data) notFound();

  const result = storyMetadata(slug, storyResponse);

  return (
    <>
      {result ? <JsonLd seo={result.seo} /> : null}
      <SeededPage seed={[[["passout-stories-slug", slug], storyResponse]]}>
        <PassoutStoriesSlug />
      </SeededPage>
    </>
  );
}
