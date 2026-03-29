"use client";

import { use, useEffect, useState } from "react";
import { database } from "../../lib/firebase";
import { ref, onValue } from "firebase/database";
import Coin from "../../components/coin";
import { useSearchParams } from "next/navigation";

export default function Home({ params }: { params: any }) {
  const usableParams = use<any>(params);
  const [room,setRoom] = useState(null);
  const searchParams = useSearchParams();
  const source = searchParams.get("source");

  useEffect(() => {
    const roomRef = ref(database,`rooms/${usableParams.roomId}`);
    onValue(roomRef,(snapshot)=>{
      setRoom(snapshot.val());
    });

  },[])

  return (
    <div>
        <Coin source={source} roomId={usableParams.roomId} room={room}/>
    </div>
  );
}