import React from "react";

export default function Card({
  children,
  className = "",
  title,
  action,
}) {
  return (
    <div
      className={`bg-[#1e293b] border border-slate-700 rounded-xl shadow-lg ${className}`}
    >
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-slate-700 px-5 py-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400">
            {title}
          </h3>

          {action}
        </div>
      )}

      <div className="p-5">{children}</div>
    </div>
  );
}