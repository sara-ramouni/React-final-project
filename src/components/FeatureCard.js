import { motion } from "framer-motion";

const Feature = ({ icon: Icon, title, desc }) => (
  <motion.div
    className="rounded-2xl p-6 bg-white/70 dark:bg-slate-900/60 shadow-sm border border-slate-200/60 dark:border-slate-700/60"
    initial={{ y: 20, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
  >
    <div className="w-12 h-12 rounded-2xl grid place-content-center mb-4 bg-slate-100 dark:bg-slate-800">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-slate-600 dark:text-slate-300 text-sm leading-6">{desc}</p>
  </motion.div>
);

export default Feature;
