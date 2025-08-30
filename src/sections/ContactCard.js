import React from "react";
import { Phone, MapPin, Mail } from "lucide-react";

const info = [
  { id: 2, icon: <MapPin className="w-8 h-8 text-green-500" />, title: "Location", desc: "3481 Melrose Place, Beverly Hill CA 90210" },
  { id: 1, icon: <Phone className="w-8 h-8 text-green-500" />, title: "Phone", desc: "(+1) 517 397 7100" },
  { id: 3, icon: <Mail className="w-8 h-8 text-green-500" />, title: "Email", desc: "Info@example.com admin@example.com" },
];

export default function ContactCard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-6">
      {info.map((item) => (
        <div
          key={item.id}
          className="flex flex-col items-center justify-center bg-white dark:bg-slate-900 rounded-2xl p-8 text-blue-900"
        >
          <div className="mb-4">{item.icon}</div>
          <h3 className="font-semibold mb-1">{item.title}</h3>
          <p className="text-center">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}
