import { Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    date: "15 August 2024",
    time: "7:00 PM",
    title: "Donate Food For Poor People",
    location: "Community Hall",
    description: "Join us for a community food drive to support families in need.",
    color: "bg-red-100 text-red-600",
  },
  {
    date: "18 August 2024", 
    time: "6:30 PM",
    title: "Iftar Feast of Suhbah Qadh",
    location: "Main Prayer Hall",
    description: "Community Iftar gathering with spiritual discourse and fellowship.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    date: "22 August 2024",
    time: "8:00 PM", 
    title: "Importance of Sadaqah",
    location: "Conference Room",
    description: "Educational session on the spiritual and social benefits of charity.",
    color: "bg-pink-100 text-pink-600",
  },
];

export const EventsSection = () => {
  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Our Upcoming Events
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Stay connected with our community through various educational, spiritual, and charitable events.
        </p>
      </div>

      <div className="space-y-6">
        {events.map((event, index) => (
          <div key={event.title} className="masjid-card rounded-2xl p-6 group hover:shadow-lg transition-all duration-300">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Date Card */}
              <div className="flex-shrink-0">
                <div className={`w-20 h-20 ${event.color} rounded-2xl flex flex-col items-center justify-center`}>
                  <Calendar className="h-6 w-6 mb-1" />
                  <span className="text-xs font-medium">
                    {event.date.split(' ')[0]}
                  </span>
                </div>
              </div>

              {/* Event Details */}
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {event.description}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex-shrink-0">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};