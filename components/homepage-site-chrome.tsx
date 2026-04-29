import { HtmlFragment } from "./html-fragment";

type HomepageSiteChromeProps = {
  html: string;
};

export function HomepageSiteChrome({ html }: HomepageSiteChromeProps) {
  return <HtmlFragment html={html} />;
}
