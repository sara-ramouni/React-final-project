import { motion } from "framer-motion";
import { ArrowRight, Clock, Star } from "lucide-react";
import Img from "./ImgPlaceholder";

const CourseCard = ({ c }) => (
  <motion.div
    className="rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm"
    initial={{ y: 24, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.35 }}
  >
    <div className="relative">
      <Img src={c.image} alt={c.title} className="h-40 w-full" />

      {c.badge && (
        <span className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-600 text-white">
          {c.badge}
        </span>
      )}
    </div>
    <div className="p-5">
      <h4 className="font-semibold mb-1 line-clamp-2">{c.title}</h4>
     
      <div className="flex items-center gap-2 text-amber-500 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < Math.round(c.rating) ? "fill-amber-400" : "opacity-30"}`}
          />
        ))}
        <span className="text-xs text-slate-500 ml-1">{c.rating} ({c.reviews})</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-300">
          <Clock className="w-4 h-4" /> {c.hours} hrs
        </div>
        
      </div>
      
    </div>
  </motion.div>
);

export default CourseCard;
