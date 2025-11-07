"use client";
import { HeroCard } from "./components/HeroCard";
import { PrayerTimes } from "./components/PrayerTimes";
import HeaderNew from "./components/headerNew";
import { useEffect, useState } from "react";

// function useIsLgScreen() {
//   const [isLg, setIsLg] = useState(false);
//   useEffect(() => {
//     const mq = window.matchMedia("(min-width: 1024px)");
//     setIsLg(mq.matches);
//     const handler = (e: MediaQueryListEvent) => setIsLg(e.matches);
//     mq.addEventListener("change", handler);
//     return () => mq.removeEventListener("change", handler);
//   }, []);
//   return isLg;
// }

const Index = () => {
  function getTodayTime(time: string) {
    const [hh, mm] = time.replace(/\s/g, '').split(":").map(Number);
    const now = new Date();
    now.setHours(hh, mm, 0, 0);
    return now;
  }
  const [data, setData] = useState<any[]>([]);
  const now = new Date();
  let nextPrayer = "";
  let nextPrayerTime = "";

  if (data && data.length > 0) {
    const upcoming = data.find(p => getTodayTime(p.adhan) > now);
    if (upcoming) {
      nextPrayer = upcoming.name;
      nextPrayerTime = upcoming.adhan;
    } else {
      nextPrayer = data[0].name;
      nextPrayerTime = data[0].adhan;
    }
  }

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");
  const [showAnnouncement, setShowAnnouncement] = useState(false);
  // Arabic names lookup
  const arabicMap: Record<string, string> = {
    Fajr: "الفجر",
    Dhuhr: "الظهر",
    Asr: "العصر",
    Maghrib: "المغرب",
    Isha: "العشاء",
    Jumma: "الجمعة",
  };
  function formatAdhan(time: string): string {
    const [hh, mm] = time.split(":");
    return `${hh} : ${mm}`;
  }



  // const isLg = useIsLgScreen();
  useEffect(() => {
    async function fetchPrayerTimes() {
      try {
        setLoading(true);

        const res = await fetch("/api/prayertime");
        if (!res.ok) throw new Error("Failed to fetch prayer times");

        const raw = await res.json();

        const base: any[] = [
          { name: "Fajr", adhan: formatAdhan(raw.fajr), iqamah: formatAdhan(raw.fajr_Iqamah) },
          { name: "Dhuhr", adhan: formatAdhan(raw.dhuhr), iqamah: formatAdhan(raw.dhuhr_Iqamah) },
          { name: "Asr", adhan: formatAdhan(raw.asr), iqamah: formatAdhan(raw.asr_Iqamah) },
          { name: "Maghrib", adhan: formatAdhan(raw.maghrib), iqamah: formatAdhan(raw.maghrib_Iqamah) },
          { name: "Isha", adhan: formatAdhan(raw.isha), iqamah: formatAdhan(raw.isha_Iqamah) },
          { name: "Jumma", adhan: formatAdhan(raw.jumma1), secondAdhan: formatAdhan(raw.jumma2) },
        ];

       setAnnouncement(raw?.announcement);
       setShowAnnouncement(true);

        const prayers = base.filter(p => typeof p.adhan === "string");

        const now = new Date();
        const nextIdx = prayers.findIndex(p => {
          const [h, m] = p.adhan.replace(/\s/g, "").split(":").map(Number);
          const t = new Date();
          t.setHours(h, m, 0, 0);
          return t > now;
        });

        if (nextIdx >= 0) prayers[nextIdx].isNext = true;

        prayers.forEach(p => { p.arabicName = arabicMap[p.name]; });

        setData(prayers);
      } catch (err: any) {
        console.error(err);
        setError("Unable to load prayer times");
      } finally {
        setLoading(false);
      }
    }

    fetchPrayerTimes();
  }, []);



  return (
    <div
      className={`
      min-h-screen
      bg-[#3a3434d7]
      lg:bg-[#ffffffd7]
      bg-[url('/assets/hero-bg.png')]
      bg-cover
      bg-center
    `}
      // style={
      //   isLg
      //     ? {} // no background image on lg and up
      //     : {
      //       backgroundImage: `url('/assets/hero-bg.png')`,
      //       backgroundSize: "cover",
      //       backgroundPosition: "center",
      //     }
      // }
    >
      {/* <Navigation /> */}
      {showAnnouncement && announcement && (
       
          <HeaderNew text={announcement} />
       
      )}
      <main className="container mx-auto px-4 py-8 max-w-[600px]">
       
        <HeroCard nextPrayer={nextPrayer} nextPrayerTime={nextPrayerTime} />
        <PrayerTimes data={data} />
      </main>
      <footer className="py-6 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center sm:flex-row sm:justify-between">
            <p className="text-sm">&copy; {new Date().getFullYear()} Masjid Al-Hidayah. All Rights Reserved.</p>
            <p className="text-sm flex items-center gap-2 mt-4 sm:mt-0">
              Developed by
              <a
                href="https://jellylabs.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-400 transition-colors"
              >
                jellylabs
              </a>
              {/* <img src={logo.src} alt="Jellylabs logo" className="w-6 h-6 rounded-full" loading="lazy" /> */}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
