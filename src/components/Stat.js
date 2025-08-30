const Stat = ({ value, label }) => (
  <div className="text-center">
    <div className="text-3xl font-extrabold tracking-tight">{value}</div>
    <div className="text-slate-600 dark:text-slate-300 text-sm mt-1">{label}</div>
  </div>
);

export default Stat;
