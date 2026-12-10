"use client";
import { useState } from "react";

type Props = { name: string };

export default function AddToTray({ name }: Props) {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Add {name} ({count} in tray)
    </button>
  );
}
