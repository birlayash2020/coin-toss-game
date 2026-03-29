"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ref, set } from "firebase/database";
import { database } from "../lib/firebase";


export default function Coin({ room, roomId, source }: { room: any, roomId: string, source?: string | null }) {
  const [choice, setChoice] = useState<"heads" | "tails" | null>(null)
  const tossCoin = () => {
    if (room.isFlipping) return

    updateRoom({ isFlipping: true });
    const randomResult = Math.random() < 0.5 ? "heads" : "tails";
    setTimeout(() => {
      updateRoom({ result: randomResult, isFlipping: false });
    }, 2000);
  };

  useEffect(() => {
    if (choice) {
      const players = room.players;
      players.forEach((player: any) => {
        if (player.id === 2) {
          player.choice = choice;
        } else {
          player.choice = choice === "heads" ? "tails" : "heads"
        }
      })
      set(ref(database, `rooms/${roomId}`), {
        ...room,
        players,
      })
    }
  }, [choice]);

  const updateRoom = ({ result, isFlipping }: { result?: string, isFlipping: boolean }) => {
    set(ref(database, `rooms/${roomId}`), {
      players: room.players,
      result: result || room.result,
      isFlipping
    });
  };

  return room && (
    <main className="min-h-screen min-w-screen flex flex-col justify-evenly bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600">
      <header className="pt-10 text-center">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-wide">
          Toss Your Coin
        </h1>
      </header>
      <section className="flex flex-col items-center gap-6">
        <div className="flex">

          <label>Room Id :</label>
          <p className="items-center font-bold">{roomId}</p>
        </div>
        <div className={`coin ${room.isFlipping ? "flip" : ""}`}>
          <Image
            src={room.result === "heads" ? "/heads.png" : "/tails.png"}
            alt="coin"
            width={180}
            height={180}
          />
        </div>
        <div className="flex">
          {!source && !choice && <button
          onClick={()=>setChoice("heads")}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl text-lg mr-4"
        >
          Heads
        </button>}
         {!source && !choice && <button
          onClick={()=>setChoice("tails")}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl text-lg"
        >
          Tails
        </button>}
        </div>


        {source && source === "create" && room?.players?.length > 1 && room?.players?.every((player: any) => player.choice !== "TBD") && <button
          onClick={tossCoin}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl text-lg"
        >
          Toss Coin
        </button>}

        <p style={{textTransform: "capitalize"}} className="text-xl font-semibold text-white">
          {source === "create" ? room?.players?.find((player: any) => player.id === 1)?.name : room?.players?.find((player: any) => player.id === 2)?.name}'s Choice: {source === "create" ? room?.players?.find((player: any) => player.id === 1)?.choice : choice}
        </p>

        {room.result !== "TBD" && <p style={{textTransform: "capitalize"}} className="text-xl font-semibold text-white">
          Result: {room?.result}
        </p>}

        {room.result !== "TBD" && <p className="text-xl font-semibold text-white">
          Winner: {room?.players?.find((details: any) => details.choice === room.result)?.name}
        </p>}

      </section>
      <footer className="text-center pb-2 text-sm opacity-70">
        🪙 Developed by <span className="font-semibold">Yash Birla</span>
      </footer>

    </main>
    // <div className="flex flex-col items-center gap-8">

  )
}