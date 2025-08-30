import Header from "../sections/Header";
import CoursesHero from "../sections/CoursesHero";
import Courses from "../sections/Courses";

import Footer from "../sections/Footer";


export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      <Header /> 
      <CoursesHero />
      <Courses />
      
      <Footer />
    </div>
  );
}
