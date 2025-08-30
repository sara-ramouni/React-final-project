import Header from "../sections/Header";
import Hero from "../sections/Hero";
import Features from "../sections/Features";
import Courses from "../sections/Courses";
import Instructors from "../sections/Instructors";
import CTA from "../sections/CTA";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      <Header />
      <Hero />
      <Features />
      <Courses />
      <CTA />
      <Instructors />
      <Footer />
    </div>
  );
}
