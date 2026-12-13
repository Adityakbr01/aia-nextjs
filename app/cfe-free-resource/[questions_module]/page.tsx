import { CfePracticeQuestionPage as CfePracticeQuestion } from "@/modules/free-resources";
import StaticPageShell from "../../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

type Props = { params: Promise<{ questions_module: string }> };

export async function generateMetadata({ params }: Props) {
  const { questions_module } = await params;
  return routePageMetadata(`/cfe-free-resource/${questions_module}`);
}

export default async function Page({ params }: Props) {
  const { questions_module } = await params;
  return (
    <StaticPageShell path={`/cfe-free-resource/${questions_module}`}>
      <CfePracticeQuestion />
    </StaticPageShell>
  );
}
