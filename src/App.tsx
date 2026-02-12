import { lazy, Suspense } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollProgress from "./components/layout/ScrollProgress";
import TableOfContents from "./components/layout/TableOfContents";
import GlossaryModal from "./components/ui/GlossaryModal";
import HeroSection from "./components/sections/HeroSection";

// Lazy load heavier sections for performance
const WhyItMatters = lazy(() => import("./components/sections/WhyItMatters"));
const BackgroundExplainer = lazy(() => import("./components/sections/BackgroundExplainer"));
const TheQuestion = lazy(() => import("./components/sections/TheQuestion"));
const HowWeDidIt = lazy(() => import("./components/sections/HowWeDidIt"));
const KeyFindings = lazy(() => import("./components/sections/KeyFindings"));
const TheBigPicture = lazy(() => import("./components/sections/TheBigPicture"));
const WhatsNext = lazy(() => import("./components/sections/WhatsNext"));
const TakeHome = lazy(() => import("./components/sections/TakeHome"));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-8 h-8 border-3 border-primary-300 border-t-primary-600 rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100">
      <ScrollProgress />
      <Navbar />
      <TableOfContents />

      <main>
        <HeroSection />
        <Suspense fallback={<SectionLoader />}>
          <WhyItMatters />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <BackgroundExplainer />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <TheQuestion />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <HowWeDidIt />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <KeyFindings />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <TheBigPicture />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <WhatsNext />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <TakeHome />
        </Suspense>
      </main>

      <Footer />
      <GlossaryModal />
    </div>
  );
}
