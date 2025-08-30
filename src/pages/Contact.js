import Header from "../sections/Header";
import HeroContact from "../sections/HeroContact";
import ContactCard from "../sections/ContactCard";
import ContactForm from "../sections/ContactForm";
import Footer from "../sections/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      <Header /> 
      <HeroContact />
      <ContactCard/>
      <ContactForm />
      <Footer />
    </div>
  );
}
