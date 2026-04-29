import { HtmlFragment } from "./html-fragment";

type HomepagePageContentProps = {
  html: string;
};

export function HomepagePageContent({ html }: HomepagePageContentProps) {
  return <HtmlFragment className="homepage-shell" html={html} />;
}
