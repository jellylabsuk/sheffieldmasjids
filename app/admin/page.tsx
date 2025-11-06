"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Save, Check } from "lucide-react";

interface PrayerTime {
    name: string;
    arabicName: string;
    adhan: string;
    iqamah?: string;
    secondAdhan?: string;
}

const MOCK_DATA: PrayerTime[] = [
    { name: "Fajr", arabicName: "الفجر", adhan: "05:10", iqamah: "05:30" },
    { name: "Dhuhr", arabicName: "الظهر", adhan: "12:45", iqamah: "13:00" },
    { name: "Asr", arabicName: "العصر", adhan: "16:10", iqamah: "16:30" },
    { name: "Maghrib", arabicName: "المغرب", adhan: "18:25", iqamah: "18:35" },
    { name: "Isha", arabicName: "العشاء", adhan: "19:50", iqamah: "20:10" },
    { name: "Jumma", arabicName: "الجمعة", adhan: "12:45", secondAdhan: "13:00" },
];

export default function PrayerTimesAdmin() {
    const [prayers, setPrayers] = useState<PrayerTime[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState("");

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                const res = await fetch("/api/prayertime");
                if (!res.ok) throw new Error("Failed to fetch prayer times");
                const data = await res.json();

                // Convert backend Firestore object to array format
                const formatted = [
                    { name: "Fajr", arabicName: "الفجر", adhan: data.fajr, iqamah: data.fajr_Iqamah },
                    { name: "Dhuhr", arabicName: "الظهر", adhan: data.dhuhr, iqamah: data.dhuhr_Iqamah },
                    { name: "Asr", arabicName: "العصر", adhan: data.asr, iqamah: data.asr_Iqamah },
                    { name: "Maghrib", arabicName: "المغرب", adhan: data.maghrib, iqamah: data.maghrib_Iqamah },
                    { name: "Isha", arabicName: "العشاء", adhan: data.isha, iqamah: data.isha_Iqamah },
                    { name: "Jumma", arabicName: "الجمعة", adhan: data.jumma1, secondAdhan: data.jumma2 }
                ];

                setPrayers(formatted);
            } catch (err) {
                console.error(err);
                setPrayers(MOCK_DATA); // fallback if needed
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);


    function handleChange(idx: number, field: keyof PrayerTime, value: string) {
        const updated = prayers.map((p, i) => (i === idx ? { ...p, [field]: value } : p));
        setPrayers(updated);
    }

    async function handleSave() {
        setSaving(true);
        setSuccess(null);

        const payload = {
            fajr: prayers[0].adhan,
            fajr_Iqamah: prayers[0].iqamah,
            dhuhr: prayers[1].adhan,
            dhuhr_Iqamah: prayers[1].iqamah,
            asr: prayers[2].adhan,
            asr_Iqamah: prayers[2].iqamah,
            maghrib: prayers[3].adhan,
            maghrib_Iqamah: prayers[3].iqamah,
            isha: prayers[4].adhan,
            isha_Iqamah: prayers[4].iqamah,
            jumma1: prayers[5].adhan,
            jumma2: prayers[5].secondAdhan,
            announcement: announcement,
        };

        try {
            const res = await fetch("/api/prayertime", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error("Failed to save");

            setSuccess("Changes saved successfully ✅");
        } catch (err) {
            setSuccess("Error saving data ❌");
            console.error(err);
        } finally {
            setSaving(false);
            setTimeout(() => setSuccess(null), 3500);
        }
    }


    if (loading) {
        return (
            <div className="min-h-screen  flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                    <span className="text-gray-600 text-sm">Loading prayer times...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cover bg-center py-12 px-4" style={{ backgroundImage: "url('/assets/hero-bg.png')" }}>
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">Prayer Times Admin</h1>
                    <p className="text-gray-600">Update adhan and iqamah schedules</p>
                </div>

                {/* Prayer Times Table */}
                <div className="bg-white/50 backdrop-blur-sm shadow-lg rounded-2xl p-6 mb-8">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">Today's Prayers</h2>
                    </div>

                    <div className="space-y-1">
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b-2 border-gray-800">
                            <p className="font-bold text-gray-800 w-40">Prayer</p>
                            <div className="flex items-center gap-8">
                                <p className="font-bold text-gray-800 w-24 text-center">Adhan</p>
                                <p className="font-bold text-gray-800 w-24 text-center">Iqamah</p>
                            </div>
                        </div>

                        {/* Prayer Rows */}
                        {prayers.map((prayer, idx) => {
                            const isJumma = prayer.name === "Jumma";
                            return (
                                <div
                                    key={prayer.name}
                                    className="flex items-center justify-between py-4 px-4 border-b border-gray-300 hover:bg-white/50 transition-colors"
                                >
                                    {/* Prayer name & Arabic */}
                                    <div className="flex items-center gap-4 w-40">
                                        <div>
                                            <h3 className="font-semibold text-gray-800">{prayer.name}</h3>
                                            <h3 className="font-semibold text-gray-600 text-sm">{prayer.arabicName}</h3>
                                        </div>
                                    </div>

                                    {/* Jumma special layout */}
                                    {isJumma ? (
                                        <div className="flex items-center gap-8">
                                            <div className="w-24">
                                                <Label className="text-xs text-gray-500 mb-1 block">1st jamah</Label>
                                                <Input
                                                    value={prayer.adhan}
                                                    onChange={(e) => handleChange(idx, "adhan", e.target.value)}
                                                    className="h-9 text-center border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                                                    placeholder="00:00"
                                                />
                                            </div>

                                            <div className="w-24">
                                                <Label className="text-xs text-gray-500 mb-1 block">2nd jamah</Label>
                                                <Input
                                                    value={prayer.secondAdhan || ""}
                                                    onChange={(e) => handleChange(idx, "secondAdhan", e.target.value)}
                                                    className="h-9 text-center border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                                                    placeholder="00:00"
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        /* Regular prayers layout */
                                        <div className="flex items-center gap-8">
                                            <div className="w-24">
                                                <Input
                                                    value={prayer.adhan}
                                                    onChange={(e) => handleChange(idx, "adhan", e.target.value)}
                                                    className="h-9 text-center border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                                                    placeholder="00:00"
                                                />
                                            </div>
                                            <div className="w-24">
                                                <Input
                                                    value={prayer.iqamah || ""}
                                                    onChange={(e) => handleChange(idx, "iqamah", e.target.value)}
                                                    className="h-9 text-center border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                                                    placeholder="00:00"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Community Announcements */}
                <div className="bg-white/50 backdrop-blur-sm shadow-lg rounded-2xl p-6 mb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Community Announcements</h2>
                    <Input
                        value={announcement}
                        onChange={(e) => setAnnouncement(e.target.value)}
                        placeholder="Enter community announcements, events, or important notices..."
                        className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    />
                </div>

                {/* Success Message */}
                {success && (
                    <Alert className="border-emerald-200 bg-emerald-50 mb-6">
                        <AlertDescription className="text-emerald-800 flex items-center gap-2">
                            <Check className="h-4 w-4" />
                            {success}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Save Button */}
                <div className="flex justify-center">
                    <Button
                        onClick={handleSave}
                        disabled={saving}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {saving ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Saving Changes...
                            </>
                        ) : (
                            <>
                                <Save className="mr-2 h-5 w-5" />
                                Save Changes
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}