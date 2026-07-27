import React from "react";

export default function Badge({
  children,
  color = "blue",
}) {
  const colors = {
    blue:
      "bg-indigo-600/20 border-indigo-500 text-indigo-300",

    green:
      "bg-emerald-600/20 border-emerald-500 text-emerald-300",

    red:
      "bg-red-600/20 border-red-500 text-red-300",

    yellow:
      "bg-yellow-600/20 border-yellow-500 text-yellow-300",

    gray:
      "bg-slate-700 border-slate-600 text-slate-300",
  };

  return (
    <span
      className={`px-2 py-1 rounded border text-[10px] font-bold uppercase ${colors[color]}`}
    >
      {children}
    </span>
  );
}