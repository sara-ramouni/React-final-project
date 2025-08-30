
import { motion } from "framer-motion";
import {  BookOpen, Users, ArrowRight } from "lucide-react";
import Img from "../components/ImgPlaceholder";
import homeimage from"../img/homeimage.png";
import Stat from "../components/Stat";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          
          <h1 className="font-mulish text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-blue-900 " >
            Better <span className="text-emerald-400">Learning Future</span> Starts With Edusion 
          </h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-xl">
            It is a long established fact that reader will be distracted readable content of a page when
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#courses" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold">
              Explore Courses  <ArrowRight className="w-5 h-5" />
            </a>
            
          </div>
        
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="relative">
            <Img src={homeimage} alt="Hero visual" className="h-80 w-full" />

            <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-700/60 p-3 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl grid place-content-center bg-slate-100 dark:bg-slate-800">
                      {i === 1 && <BookOpen className="w-5 h-5" />}
                      {i === 2 && <Users className="w-5 h-5" />}
                      
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{["4500+ Online Coursens", "7500+ Active student"][i - 1]}</p>
                     
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
