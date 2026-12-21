
"use client";

import { useEffect, useState } from "react";

export default function LiveTimestamp() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(
      new Date().toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    );
  }, []);

  return <>{time && `Fresh request  ${time}`}</>;
}
