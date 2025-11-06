import { PrayerTimes } from "./PrayerTimes";

export default function HeroWithPrayerTimes({ data: { data } }: { data: { data: any } }) {
    return (
        <section className="w-full py-12 bg-white  ">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-4">
                {/* Left: Content aligned to end */}
                <div className="flex flex-col justify-center items-end h-full mx-auto md:mx-0">
                    <div className="max-w-[400px]">
                        <h1 className="text-3xl md:text-4xl font-bold mb-3 capitalize text-center md:text-left">
                            Today's Prayer Times
                        </h1>
                        <div className="mb-4 text-center md:text-left">
                            <p className="text-sm text-gray-600">
                                Islamic: <span className="font-semibold">As-Salat, 18 Muharram 1442 AH</span>
                            </p>
                            <p className="text-base text-gray-800">{new Date().toLocaleDateString("en-US", {weekday: "long",year: "numeric",month: "long",day: "numeric"})}</p>
                        </div>
                        <blockquote className="border-l-4 border-blue-300 pl-4 italic text-gray-700">
                            "O you who have believed, seek help through patience and prayer.
                            Indeed, Allah is with the patient."
                        </blockquote>
                    </div>
                </div>
                {/* Right: Prayer Times Table */}
                <div className="flex justify-center w-full items-center md:justify-start md:w-[70%] ">
                    <PrayerTimes data={data} />
                </div>
            </div>
        </section>
    );
}
