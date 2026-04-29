import type { HomeData } from "../home.types";
import { HomeHorizontalSection } from "./home-horizontal-section";
import { HomepageChromeNative, HomepageHeroNative } from "./home-native";
import { HomeRemainingSections } from "./home-remaining-sections";
import { HomeScripts } from "./home-scripts";

type HomePageProps = {
  data: HomeData;
};

export function HomePage({ data }: HomePageProps) {
  return (
    <>
      <HomepageChromeNative data={data} />
      <HomepageHeroNative data={data}>
        <HomeHorizontalSection data={data.horizontalSection} />
        <HomeRemainingSections />
      </HomepageHeroNative>
      <HomeScripts />
    </>
  );
}
