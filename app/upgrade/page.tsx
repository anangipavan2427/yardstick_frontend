"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { api } from "@/lib/api";

export default function UpgradePage() {
  const [message, setMessage] = useState("");

  const handleUpgrade = async () => {
    try {
      await api("/tenants/upgrade", { method: "POST" });
      setMessage("Upgrade successful! Note limit removed.");
    } catch {
      setMessage("Upgrade failed.");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Upgrade Plan</h2>
        <button onClick={handleUpgrade} className="bg-blue-500 text-white px-3 py-1 rounded">
          Upgrade to Pro
        </button>
        {message && <p className="mt-4">{message}</p>}
      </div>
    </div>
  );
}
