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
   <nav className="grid grid-cols-3 items-center border-b px-6 py-3">

  <h2 className="text-lg font-semibold justify-self-start">
    Jersey vala
  </h2>

 
  <div className="flex justify-center gap-6">
    <Link href="/dashboard">Dashboard</Link>
    <Link href="/users">Users</Link>
    <Link href="/Cricket">Cricket</Link>
    <Link href="/Football">Football</Link>
    <Link href="/Basketball">Basketball</Link>
    <Link href="/Hockey">Hockey</Link>
  </div>


  <div className="justify-self-end">
    <Button variant="outline" size="sm" onClick={handleLogout}>
      Logout
    </Button>
  </div>
</nav>

  );
}
