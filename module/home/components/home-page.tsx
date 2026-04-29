import type { HomeData } from "../home.types";
import { HomePageContent } from "./home-page-content";
import { HomepageChromeNative, HomepageHeroNative } from "./home-native";
import { HomeScripts } from "./home-scripts";
import { HomeStyleEmbeds } from "./home-style-embeds";

type HomePageProps = {
  data: HomeData;
};

export function HomePage({ data }: HomePageProps) {
  return (
    <>
      <HomeStyleEmbeds html={data.fragments.styleEmbedsHtml} />
      <HomepageChromeNative data={data} />
      <HomepageHeroNative data={data}>
        <HomePageContent html={data.fragments.pageAfterHeroHtml} />
      </HomepageHeroNative>
      <HomeScripts />
    </>
  );
}
