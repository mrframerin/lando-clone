import { HtmlFragment } from "./html-fragment";

type HomePageContentProps = {
  html: string;
};

export function HomePageContent({ html }: HomePageContentProps) {
  return <HtmlFragment className="homepage-shell" html={html} />;
}
