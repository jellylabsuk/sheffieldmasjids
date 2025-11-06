
export default function Prayer({ data, nextPrayer }: { data: any, nextPrayer: any }) {
    const date = new Date();
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    return (
        <div className=" bg-white  flex items-center justify-center" id="prayer-times relative" >
            <div className="absolute left-0 md:left-10 overflow-hidden">
            </div>
            <div className="container mx-auto px-2">
                <div className="relative rounded-2xl md:p-12 p-4">
                    <div className="">
                        <div className="text-center mb-6">
                            <h1 className="text-3xl font-bold text-green-500">
                                Prayer Times
                            </h1>
                            <p className="text-black text-lg font-semibold">
                                {date.getDate()} {months[date.getMonth()]} {date.getFullYear()}
                            </p>
                        </div>
                        {/* Prayer Cards */}
                        <div className="flex flex-wrap gap-8 justify-center">
                            {data.map((prayer: any) => (
                                <div
                                    key={prayer.name}
                                    className={`flex flex-col gap-2 rounded-2xl p-6 min-w-[150px] shadow-xl items-center backdrop-blur-xl bg-white/10 border 
                                    ${prayer.name === nextPrayer ? "border-green-400 shadow-green-400/40" : ""}`}
                                >
                                    <h2 className="text-lg font-bold text-black tracking-wide">{prayer.name}</h2>
                                    <div className="w-full h-[2px] rounded-full bg-black " />
                                    <span className="text-2xl font-bold text-green-500">{prayer.adhan}</span>
                                    <span className="font-medium text-sm text-black">
                                        Iqamah: <span className="font-semibold">{prayer.iqamah}</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
