import { readJson } from "@/lib/read-json";
import { HomePage as HomeModulePage, type HomeData } from "@/module/home";

const homeData = readJson<HomeData>("module/home/content/home.json");

export default function HomePage() {
  return <HomeModulePage data={homeData} />;
}
