import { getLatestRelease } from "./lib/release";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Download } from "./components/Download";
import { Footer } from "./components/Footer";

export default async function Home() {
  const release = await getLatestRelease();

  return (
    <>
      <div className="ambient" aria-hidden="true" />
      <Header />

      <main id="top" className="flex-1">
        <Hero />
        <Features />
        <Download release={release} />
      </main>

      <Footer />
    </>
  );
}
