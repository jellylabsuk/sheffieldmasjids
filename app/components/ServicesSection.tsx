import { BookOpen, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import "../globals.css";
import "../app.css";

const services = [
  {
    title: "Quran Teaching",
    description: "Join our comprehensive Quran classes with qualified teachers for all ages and levels.",
    icon: BookOpen,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Community Support",
    description: "Access our community programs, food drives, and support services for families in need.",
    icon: Heart,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    title: "Youth Programs",
    description: "Engaging activities and educational programs designed specifically for our youth community.",
    icon: Users,
    color: "text-emerald",
    bgColor: "bg-emerald/10",
  },
];

export const ServicesSection = () => {
  return (
    <section className="py-16  rounded-2xl mb-8 bg-blue-50" id="about">
      <div className="container mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Our Services For Humanity
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover our comprehensive programs and services designed to strengthen our community and support spiritual growth.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={service.title} className="masjid-card rounded-2xl p-6 text-center group">
            <div className={`w-16 h-16 ${service.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
              <service.icon className={`h-8 w-8 ${service.color}`} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              {service.title}
            </h3>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              {service.description}
            </p>
            <Button 
              variant="outline" 
              size="sm"
              className="hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Learn More
            </Button>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};