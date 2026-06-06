"use client";

import { useEffect, useState } from "react";

export default function DateTimeBox() {
  const [value, setValue] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();

      const parts = new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).formatToParts(now);

      const weekday = parts.find((p) => p.type === "weekday")?.value;
      const day = parts.find((p) => p.type === "day")?.value;
      const month = parts.find((p) => p.type === "month")?.value;
      const year = parts.find((p) => p.type === "year")?.value;
      const hour = parts.find((p) => p.type === "hour")?.value;
      const minute = parts.find((p) => p.type === "minute")?.value;

      const formatted = `${weekday}، ${day} ${month} ${year}، ${hour}:${minute}`;

      setValue(formatted);
    };

    update();

    const interval = setInterval(update, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      dir="rtl"
      className="inline-flex items-center text-[#414A53]  py-1 rounded-md text-sm "
    >
      {value}
    </div>
  );
}
