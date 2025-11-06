import { Clock } from "lucide-react";
import { useState, useEffect } from "react";

interface HeroCardProps {
  nextPrayer: string;
  nextPrayerTime: string;
}

function FlipDigit({ value }: { value: string }) {
  const [prev, setPrev] = useState(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (value !== prev) {
      setFlipping(true);
      setTimeout(() => {
        setPrev(value);
        setFlipping(false);
      }, 300);
    }
  }, [value, prev]);

  return (
    <div className="relative w-10 h-12 bg-black/50 text-white rounded-md flex items-center justify-center overflow-hidden mx-1">
      <div className={`absolute inset-0 flex items-center justify-center text-xl font-bold transition-all duration-300 ${flipping ? "flip-anim" : ""}`}>
        {value}
      </div>
    </div>
  );
}


export function HeroCard({ nextPrayer, nextPrayerTime }: HeroCardProps) {
  const [h, setH] = useState("00");
  const [m, setM] = useState("00");
  const [s, setS] = useState("00");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const [hours, minutes] = nextPrayerTime.split(":").map(Number);
      const nextPrayerDate = new Date();
      nextPrayerDate.setHours(hours, minutes, 0, 0);

      if (nextPrayerDate <= now) nextPrayerDate.setDate(nextPrayerDate.getDate() + 1);

      const diff = nextPrayerDate.getTime() - now.getTime();

      const hrs = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, "0");
      const mins = String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
      const secs = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, "0");

      setH(hrs);
      setM(mins);
      setS(secs);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [nextPrayerTime]);

  const bgImage: Record<string, string> = {
    Fajr: "fajr.jpeg",
    Dhuhr: "dhuhr.jpeg",
    Asr: "asar.jpeg",
    Maghrib: "maghrib.jpeg",
    Isha: "isha.jpeg",
    Jumma: "jumma.jpeg",
  };

  return (
    <div
      className="hero-card masjid-card rounded-2xl p-8 md:p-12 mb-8 animate-fade-in relative overflow-hidden border-none"
      style={{
        backgroundImage: `url("/assets/${bgImage[nextPrayer as keyof typeof bgImage]}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/30 z-0" />

      <div className="relative z-10 text-center md:text-left text-white flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-bold ">
          Next Prayer: {nextPrayer}
        </h1>
        <p className="text-2xl">
          at <span className="font-semibold">{nextPrayerTime}</span>
        </p>
        <div className="flex items-center justify-center md:justify-start gap-2">
          <Clock className="h-4 w-4" />
          <span>Remaining Time</span>
        </div>

        {/* Flip timer */}
        <div className="flex items-center justify-center md:justify-start">
          <FlipDigit value={h[0]} />
          <FlipDigit value={h[1]} />
          <span className="text-xl font-bold mx-1">:</span>
          <FlipDigit value={m[0]} />
          <FlipDigit value={m[1]} />
          <span className="text-xl font-bold mx-1">:</span>
          <FlipDigit value={s[0]} />
          <FlipDigit value={s[1]} />
        </div>
      </div>
    </div>
  );
}
