import { HtmlFragment } from "./html-fragment";

type HomeStyleEmbedsProps = {
  html: string;
};

export function HomeStyleEmbeds({ html }: HomeStyleEmbedsProps) {
  return <HtmlFragment html={html} />;
}
