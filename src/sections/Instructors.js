import Img from "../components/ImgPlaceholder";
import { Star } from "lucide-react";
import insta1 from "../img/insta1.jpg";
import insta2 from "../img/insta2.jpg";
import insta3 from "../img/insta3.jpg";
import { image } from "framer-motion/client";

const instructors = [
  { id: 1, name: "Daniel Miller", role: "Logo Expert", image:insta1 },
  { id: 2, name: "Masum Billah", role: "Developer" , image:insta2},
  { id: 3, name: "Kenneth Renteria", role: "Marketer" , image:insta3 },
];

export default function Instructors() {
  return (
    <section id="instructors" className="py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold">Meet Our Instructors</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Experts from leading tech companies and universities.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructors.map(t => (
            <div key={t.id} className="rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
            <Img src={t.image} alt={t.name} className="h-48 w-full" />

              <div className="p-5">
                <h4 className="font-semibold">{t.name}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">{t.role}</p>
                <div className="mt-4 flex items-center gap-2 text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
