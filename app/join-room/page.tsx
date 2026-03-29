"use client"
import Link from "next/link";
import { useEffect, useState } from "react";
import { database } from "../lib/firebase";
import { onValue, ref, set } from "firebase/database";
import { redirect } from "next/navigation";

export default function Home() {
    const [roomId, setRoomId] = useState<string | null>(null);
    const [room, setRoom] = useState<any>(null)
    const [name, setName] = useState("");

    const joinRoom = () => {
        const players = room.players;
        players.push({ id: 2, name, choice: "TBD" });
        if (room) {
            set(ref(database, `rooms/${roomId}`), {
                ...room,
                players,
            }).then(() => {
                redirect(`/rooms/${roomId}`);
            });
        }
    }

    useEffect(() => {
        if (roomId) {
            const roomRef = ref(database, `rooms/${roomId}`);
            onValue(roomRef, (snapshot) => {
                setRoom(snapshot.val());
            });
        }

    }, [roomId])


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
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-yellow-500 text-yellow-400 placeholder-yellow-600 outline-none focus:ring-2 focus:ring-yellow-400 transition"
                    />
                </div>
                <div className="flex w-64 gap-2">
                    <label className="text-2xl">
                        Room ID:
                    </label>
                    <input className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-yellow-500 text-yellow-400 placeholder-yellow-600 outline-none focus:ring-2 focus:ring-yellow-400 transition"
                    placeholder="Enter your name" name="roomId" id="roomId" onChange={(e) => setRoomId(e.currentTarget.value)}
                    />
                </div>
                {room && roomId && <button className="w-64 py-3 rounded-xl bg-white text-amber-600 font-semibold shadow-lg hover:scale-105 transition" onClick={() => joinRoom()}>Join</button>}
            </section>
            <footer className="text-center pb-6 text-sm opacity-70">
                🪙 Developed by <span className="font-semibold">Yash Birla</span>
            </footer>
        </main>
    )
}