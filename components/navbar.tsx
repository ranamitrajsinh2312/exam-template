"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <nav className="flex items-center justify-between border-b px-6 py-3">
      <h2 className="text-lg font-semibold"> Jersey vala</h2>

      <div className="flex gap-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/users">Users</Link>
        <Link href="/Cricket">Cricket</Link>
        <Link href="/Football">Football</Link>
        <Link href="/Basketball">Basketball</Link>
        <Link href="/Hockey">Hockey</Link>
        <Button className="bg-blue-500 hover:bg-blue-600 text-white"variant="outline" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </nav>
  );
}
