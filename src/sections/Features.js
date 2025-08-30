import FeatureCard from "../components/FeatureCard";
import { GraduationCap, Users, Sandwich} from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="py-16 bg-slate-50 dark:bg-slate-950">
      
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard icon={GraduationCap} title="Quality Education" desc="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore." />
          <FeatureCard icon={Users} title="Experienced Teachers" desc="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore." />
          <FeatureCard icon={Sandwich} title="Delicious Food" desc="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore." />
        </div>
      
    </section>
  );
}
