import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DonateBanner() {
  const handleDonate = () => {
    // In a real app, this would link to a donation platform
    window.open('https://example.com/donate', '_blank');
  };

  return (
    <div className="masjid-card rounded-2xl p-6 bg-gradient-to-r from-accent/10 to-primary/5 border border-accent/20 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
            <Heart className="h-6 w-6 text-accent fill-current" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-foreground mb-1">
              Support Our Masjid
            </h3>
            <p className="text-sm text-muted-foreground">
              Help us maintain and improve our community services
            </p>
          </div>
        </div>
        
        <Button
          onClick={handleDonate}
          className="donate-btn focus-ring px-8 py-3 font-semibold"
          size="lg"
        >
          Donate Now
        </Button>
      </div>
    </div>
  );
}