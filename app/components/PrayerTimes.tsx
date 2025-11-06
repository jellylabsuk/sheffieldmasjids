interface PrayerTime {
  name: string;
  arabicName: string;
  adhan: string;
  iqamah?: string;
  isNext?: boolean;
}

const prayerBg: { [key: string]: string } = {
  Fajr: "",
  Dhuhr: "",
  Asr: "",
  Maghrib: "",
  Isha: "",
};


export function PrayerTimes({ data }: { data: any }) {
  return (
    <div className="bg-white/50 backdrop-blur-sm shadow-lg rounded-2xl p-6 mb-8 animate-slide-up relative" >
      {/* header */}
      <div className="flex items-center justify-center gap-3 mb-6 z-10 relative">
        <h2 className="text-2xl font-bold text-gray-800">Today's Prayers</h2>
      </div>

      {/* list */}
      <div className="">
        <div className="flex items-center justify-between mx-2">
          <p className="font-bold">Prayer</p>
          <div className="flex items-center gap-10">
            <p className="font-bold">Adhan</p>
            <p className="font-bold">Iqamah</p>
          </div>
        </div>
        {data.map((prayer: any) => {
          const isJumma = prayer.name === "Jumma";

          return (
            <div
              key={prayer.name}
              className={`relative prayer-row flex items-center justify-between py-4 text-black px-2 border-b border-black`}
            >
              {/* Prayer name & Arabic */}
              <div className="relative z-10 flex items-center gap-4">
                <div>
                  <h3 className="font-semibold drop-shadow">{prayer.name}</h3>
                  <h3 className="font-semibold drop-shadow">{prayer.arabicName}</h3>
                </div>
              </div>

              {/* 🕌 If it's Jumma → show 2 Adhan times stacked vertically */}
              {isJumma ? (
                <div className="relative z-10 flex flex-col items-center gap-1">
                  <div className="flex items-center gap-6">
                    <p>1st Jamah</p>
                    <div className="font-bold text-lg drop-shadow">{prayer.adhan}</div>
                  </div>
                  <div className="flex items-center gap-6">
                    <p>2nd Jamah</p>
                    <div className="font-bold text-lg drop-shadow">{prayer.secondAdhan}</div>
                  </div>
                </div>
              ) : (
                /* Regular prayers layout */
                <div className="relative z-10 flex items-center gap-4">
                  <div className="font-bold text-lg drop-shadow">{prayer.adhan}</div>
                  <div className="w-px h-12 bg-black"></div>
                  {prayer.iqamah && (
                    <div className="text-lg font-bold drop-shadow">{prayer.iqamah}</div>
                  )}
                </div>
              )}
            </div>
          );
        })}

      </div>
    </div>
  );
}