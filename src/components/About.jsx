
import React, { useState } from "react";
  
export default function Home() {
  const [random, setRandom] = useState(0);

  return (
    <div>

      <button onClick={() => setRandom(Math.round(Math.random() * 100))}>Rnd</button>

      <p>Random: {random}</p>
    </div>
  )
}
