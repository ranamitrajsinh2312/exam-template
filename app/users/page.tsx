"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/navbar";

export default function UserPage() {
  return (
    // <ProtectedRoute>
      <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-semibold">User</h1>
        <p className="text-muted-foreground mt-2">
          Welcome to the User
        </p>
      </div></>

    /* </ProtectedRoute> */
  );
}
