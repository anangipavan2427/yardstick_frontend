"use client";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <nav className="w-full p-4 bg-gray-800 text-white flex justify-between items-center">
      <h1 className="text-xl font-bold">SaaS Notes</h1>
      <div className="space-x-4">
        <button onClick={() => router.push("/dashboard")} className="hover:underline">
          Dashboard
        </button>
        <button onClick={() => router.push("/upgrade")} className="hover:underline">
          Upgrade
        </button>
        <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
          Logout
        </button>
      </div>
    </nav>
  );
}
