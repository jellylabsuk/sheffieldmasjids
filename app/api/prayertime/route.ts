// app/api/prayer/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/firebaseClient";
import { doc, setDoc, getDoc } from "firebase/firestore";

const docRef = doc(db, "prayertimes", "times");

export async function GET() {
  try {
    const snap = await getDoc(docRef);

    if (!snap.exists()) {
      return NextResponse.json({ message: "No prayer data found" }, { status: 404 });
    }

    return NextResponse.json(snap.data());
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch prayer times", err }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await setDoc(docRef, body, { merge: true });

    return NextResponse.json({ message: "Prayer times saved successfully" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to save prayer times", err }, { status: 500 });
  }
}
