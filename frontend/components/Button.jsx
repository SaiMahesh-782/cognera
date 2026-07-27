import React from "react";

export default function Button({
  children,
  onClick,
  type = "button",
  loading = false,
  variant = "primary",
  className = "",
}) {
  const styles = {
    primary:
      "bg-indigo-600 hover:bg-indigo-500 text-white",

    success:
      "bg-emerald-600 hover:bg-emerald-500 text-white",

    danger:
      "bg-red-600 hover:bg-red-500 text-white",

    secondary:
      "bg-slate-700 hover:bg-slate-600 text-white",
  };

  return (
    <button
      type={type}
      disabled={loading}
      onClick={onClick}
      className={`px-5 py-2 rounded-lg font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}