import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../img/logo.png"
const navItems = [
  { label: "Home", href: "#home" },
  { label: "Pages", href: "#" },
  { label: "Courses", href: "#Courses" },
  { label: "Blog", href: "#features" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-slate-900/60 border-b border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
         <img src={logo} className="w-17 h-17" />

        <nav className="hidden md:flex items-center gap-8 font-bold text-lg">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
              {n.label}
            </a>
          ))}
          <button className="ml-4 px-6 py-2 rounded-xl bg-green-500 text-white dark:bg-green-700 dark:text-slate-900 text-sm">
           Login
          </button>

           <button className="ml-4 px-6 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm">
            Sign In
          </button>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(v => !v)} aria-label="Toggle Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200/70 dark:border-slate-800 px-4 pb-4">
          <div className="flex flex-col gap-3 py-3">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-sm">{n.label}</a>
            ))}
             <button className="ml-4 px-6 py-2 rounded-xl bg-green-500 text-white dark:bg-green-700 dark:text-slate-900 text-sm">
           Login
          </button>

           <button className="ml-4 px-6 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm">
            Sign In
          </button>
          </div>
        </div>
      )}
    </header>
  );
}
