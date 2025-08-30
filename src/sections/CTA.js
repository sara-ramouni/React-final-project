import { PlayCircle, ArrowRight } from "lucide-react";
import Img from "../components/ImgPlaceholder";
import ctv1 from "../img/ctv1.png";

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-emerald-100 to-pink-100 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-mulish text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-blue-900 ">One Platfrom & Many Courses For You</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-xl">From blogs to emails to ad copies, auto-generate catchy, original, and high-converting copies in popular tones languages.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#pricing" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white text-slate-900 font-semibold">
             Explore Our Courses <ArrowRight className="w-5 h-5" />
            </a>
           
          </div>
        </div>
        <Img src={ctv1} className="h-70 rounded-3xl" alt="CTA" />
      </div>
    </section>
  );
}
