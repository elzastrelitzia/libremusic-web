import * as motion from "motion/react-client";

import { getLatestRelease } from "./lib/release";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LoadingScreen } from "./components/LoadingScreen";
import { Features } from "./components/Features";
import { Download } from "./components/Download";
import { Footer } from "./components/Footer";

export default async function Home() {
  const release = await getLatestRelease();

  return (
    <>
      <LoadingScreen />
      <motion.div
        className="ambient motion"
        aria-hidden="true"
        animate={{ x: "-2rem", y: "1.5rem" }}
        transition={{
          duration: 28,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />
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
