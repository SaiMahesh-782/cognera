import React from "react";
import {
  Wifi,
  WifiOff,
} from "lucide-react";

export default function StatusIndicator({
  online = true,
  text,
}) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-1 rounded border text-xs font-bold ${
        online
          ? "bg-emerald-900/30 border-emerald-500 text-emerald-400"
          : "bg-red-900/30 border-red-500 text-red-400"
      }`}
    >
      {online ? (
        <Wifi size={14} />
      ) : (
        <WifiOff size={14} />
      )}

      {text}
    </div>
  );
}