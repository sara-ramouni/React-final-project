import React from "react";

export default function ContactForm() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* العنوان */}
      <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
        Send your message
      </h2>

      <form className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border rounded-lg px-4 py-2 w-full"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border rounded-lg px-4 py-2 w-full"
          />
        </div>
        <input
          type="text"
          placeholder="Your Subject"
          className="border rounded-lg px-4 py-2 w-full"
        />
        <textarea
          placeholder="Your Message"
          className="border rounded-lg px-4 py-2 w-full h-32 resize-none"
        />
        <button
          type="submit"
          className="mx-auto mt-4 px-6 py-3 bg-green-500 text-white rounded-full font-semibold"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
