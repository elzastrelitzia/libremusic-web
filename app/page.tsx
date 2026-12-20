import { getLatestRelease, getScreenshots } from "./lib/release";
import { CursorTrail } from "./components/CursorTrail";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Gallery } from "./components/Gallery";
import { Features } from "./components/Features";
import { Download } from "./components/Download";
import { Footer } from "./components/Footer";

export default async function Home() {
  const release = await getLatestRelease();
  const shots = await getScreenshots(release?.version);

  return (
    <>
      <div className="ambient" aria-hidden="true" />
      <CursorTrail />

      <Header />

      <main id="top" className="flex-1">
        <Hero hero={shots?.[0]} />
        <Gallery shots={shots} />
        <Features />
        <Download release={release} />
      </main>

      <Footer />
    </>
  );
}
