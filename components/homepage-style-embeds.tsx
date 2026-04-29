import { HtmlFragment } from "./html-fragment";

type HomepageStyleEmbedsProps = {
  html: string;
};

export function HomepageStyleEmbeds({ html }: HomepageStyleEmbedsProps) {
  return <HtmlFragment html={html} />;
}
