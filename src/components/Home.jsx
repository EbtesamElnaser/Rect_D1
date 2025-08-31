import React, { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div>

      <h1 >Welcome</h1>
      <h2>From Home Page</h2>

      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus,
        doloribus impedit incidunt esse aliquid facere laboriosam et dignissimos
        possimus animi eius voluptas in at saepe? Ea quis atque illo eligendi
        maxime laboriosam consequuntur adipisci, repellat explicabo numquam
        nobis molestias alias architecto magni! Culpa quae earum fugit ipsum
        non voluptatibus debitis.
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus,
        doloribus impedit incidunt esse aliquid facere laboriosam et dignissimos
        possimus animi eius voluptas in at saepe? Ea quis atque illo eligendi
        maxime laboriosam consequuntur adipisci, repellat explicabo numquam
        nobis molestias alias architecto magni! Culpa quae earum fugit ipsum
        non voluptatibus debitis.
      </p>



      <button onClick={() => setCount(count + 1)}>Inc</button>
      <button onClick={() => setCount(count - 1)}>Dec</button>

      <p>Counter: {count}</p>
    </div>
  )
}
