import React, { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import GlobalCursors from "@/components/GlobalCursors";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { IntroLoader } from "@/components/IntroLoader";
import { DynamicIslandTOC } from "@/components/ui/dynamic-island-toc";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const Internships = lazy(() => import("@/pages/Internships"));
const BlogsEvents = lazy(() => import("@/pages/BlogsEvents"));
const Contact = lazy(() => import("@/pages/Contact"));
const EventDemo = lazy(() => import("@/pages/EventDemo"));
const HikeDemo = lazy(() => import("@/pages/HikeDemo"));
const NotFound = lazy(() => import("@/pages/not-found"));

const queryClient = new QueryClient();

// Error Boundary for handling chunk loading errors and other runtime crashes
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any) {
    // Check if it's a chunk loading error
    if (error?.name === 'ChunkLoadError' || error?.message?.includes('loading chunk')) {
      window.location.reload();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-center text-white">
          <h2 className="mb-4 text-2xl font-bold">Something went wrong</h2>
          <p className="mb-8 text-slate-400">The application encountered an error. This often happens after a new deployment.</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700 transition-colors"
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Small timeout to ensure the new content is rendered before scrolling
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 10);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  useSmoothScroll(); // Initialize Lenis
  
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollProgressBar />
      <GlobalCursors />
      <Navbar />
      <main className="flex-grow">
        <ScrollToTop />
        <ErrorBoundary>
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center text-sm text-slate-500">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/internships" element={<Internships />} />
              <Route path="/blogs-events" element={<BlogsEvents />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/event-demo" element={<EventDemo />} />
              <Route path="/hike-demo" element={<HikeDemo />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {showIntro && <IntroLoader onComplete={() => setShowIntro(false)} />}
        <Router basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <DynamicIslandTOC>
            <AppRoutes />
          </DynamicIslandTOC>
        </Router>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
