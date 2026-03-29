"use client"
import Button from 'next/link';
import React, { useEffect, useState } from 'react'
import Coin from './coin';
import { database } from "../lib/firebase";
import { ref, set, onValue } from "firebase/database";
import Link from 'next/link';
import { redirect } from 'next/navigation';

export const LandingPage = () => {
    const [player1, setPlayer1] = useState(false);
    const [player2, setPlayer2] = useState(false);
    const [room, setRoom] = useState(null);

    useEffect(() => {
        const roomRef = ref(database, "rooms/room1");
        onValue(roomRef, (snapshot) => {
            setRoom(snapshot.val());
        });
    }, []);

    const createRoom = () => {
        set(ref(database, "rooms/room1"), {
            player1: "heads",
            player2: "tails"
        });
    };

    return (
        <main className="min-h-screen min-w-screen flex flex-col justify-between bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600">
            <header className="pt-20 text-center">
                <h1 className="text-4xl sm:text-6xl font-bold tracking-wide">
                    Toss Your Coin
                </h1>
            </header>
            <section className="flex flex-col items-center gap-6">
                <button onClick={() => redirect("/create-room")} className="w-56 py-3 rounded-xl bg-white text-amber-600 font-semibold shadow-lg hover:scale-105 transition">
                    Create Room
                </button>
                <button onClick={() => redirect("/join-room")} className="w-56 py-3 rounded-xl border border-white font-semibold hover:bg-white hover:text-amber-600 transition">
                    Join
                </button>
            </section>
            <footer className="text-center pb-6 text-sm opacity-70">
                🪙 Developed by <span className="font-semibold">Yash Birla</span>
            </footer>
        </main>
    )
};