"use client";

import { database } from "../lib/firebase";
import { ref, set } from "firebase/database";
import { generateRoomId } from "../utils/generateRoomId";
import { redirect } from "next/navigation";
import { useState } from "react";

export default function Home() {
    const [name, setName] = useState("");

    const createRoom = () => {
        const roomId = generateRoomId();
        set(ref(database, `rooms/${roomId}`), {
            players:[{id: 1, name, choice: "TBD"}],
            result: "TBD",
            isFlipping: false
        });
        redirect(`/rooms/${roomId}?source=create`);
    };

    return (
        <main className="min-h-screen min-w-screen flex flex-col justify-around bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600">
            <header className="pt-20 text-center">
                <h1 className="text-4xl sm:text-6xl font-bold tracking-wide">
                    Toss Your Coin
                </h1>
            </header>
            <section className="flex flex-col h-100 items-center  pt-40 gap-6">
                <div className="flex w-64 gap-2">
                    <label className="text-2xl">
                        Name 
                    </label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        autoFocus
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-yellow-500 text-yellow-400 placeholder-yellow-600 outline-none focus:ring-2 focus:ring-yellow-400 transition"
                    />
                </div>
                <button
                    onClick={createRoom}
                    className="w-64 py-3 rounded-xl bg-white text-amber-600 font-semibold shadow-lg hover:scale-105 transition"
                >
                    Create Room
                </button>
            </section>
             <footer className="text-center pb-6 text-sm opacity-70">
                🪙 Developed by <span className="font-semibold">Yash Birla</span>
            </footer>
        </main>

    );
}