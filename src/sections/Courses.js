import { image } from "framer-motion/client";
import CourseCard from "../components/CourseCard";
import course1 from "../img/course1.jpg";
import course2 from "../img/course2.jpg";
import course3 from "../img/course3.jpg";
import course4 from "../img/course4.jpg";

const courses = [
  { id: 1, title: "Complete React Bootcamp", rating: 4.8, reviews: 1321, hours: 18, badge: "256", image: course1 },
  { id: 2, title: "UI/UX Design From Scratch", rating: 4.7, reviews: 894, hours: 14, badge: "Free", image: course2 },
  { id: 3, title: "Python for Data Analysis", rating: 4.9, reviews: 2210, hours: 22, badge: "250", image: course3 },
  { id: 4, title: "Next.js & Tailwind Mastery", rating: 4.8, reviews: 640, hours: 11, badge: "300", image: course4 },
];

export default function Courses() {
  return (
    <section id="courses" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">Choose Our Top Courses</h2>
          </div>
          
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map(c => <CourseCard key={c.id} c={c} />)}
        </div>
      </div>
    </section>
  );
}
