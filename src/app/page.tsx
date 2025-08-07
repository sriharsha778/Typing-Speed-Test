"use client";
import React, { useRef, useState } from "react";

export default function Main() {
  const [data, setData] = useState("");
  const [time, setTime] = useState(10);
  const [started, setStarted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const timerOn = () => {
    if (started) return;

    setStarted(true);

    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          setStarted(false);
          alert("Time's up!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setData(e.target.value);
    if (!started) {
      timerOn();
    }
  };

  const dataInput = "This is the input";

  return (
    <div className="flex flex-col w-screen h-screen bg-black items-center justify-center space-y-6">
      <h1 className="text-white text-2xl">Time: {time}s</h1>
      <textarea
        onChange={handleChange}
        value={data}
        rows={15}
        cols={80}
        placeholder="Enter data here"
        className="border-2 border-gray-600 text-gray-50 p-5 bg-gray-900 shadow-2xl rounded-md"
      />
      {time == 0 && (
        <div className="text-white">
          <h1>Word count : {data.length / 4} / min</h1>

          <h1>Char count: {data.length}</h1>
        </div>
      )}

      <div>
        {dataInput.split("").map((char, idx) => {
          let style = "text-gray-400";
          if (idx < data.length) {
            style = data[idx] === char ? "text-green-300" : "text-red-300";
          } else if (idx === data.length) {
            style = "bg-white text-black animate-pulse"; // caret effect
          }
          return (
            <span key={idx} className={style}>
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
}
