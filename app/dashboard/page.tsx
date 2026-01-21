"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/navbar";
import { useState } from "react";

import { useRouter } from "next/navigation";
        import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel,FieldDescription} from "@/components/ui/field";


export default function DashboardPage() {
    const router = useRouter();
  const handlebutton = () => {
   router.push("/users");
  };
  return (
    // <ProtectedRoute>
      <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome to the dashboard
        </p>
        <Button className="mt-4" onClick={handlebutton}>Kya Gunda banega Button</Button>
      </div>

      <div className="p-6">
 <Field>
      <FieldLabel htmlFor="input-demo-api-key">API Key</FieldLabel>
      <Input id="input-demo-api-key" type="password" placeholder="sk-..." />
      <FieldDescription>
        Your API key is encrypted and stored securely.
      </FieldDescription>
    </Field>

    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src="https://i.pinimg.com/736x/5d/f1/d2/5df1d2f63491237c9bc37965189a3cd6.jpg"
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
      />
      
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">Like</Badge>
        </CardAction>
        <CardTitle>Virat Kohli</CardTitle>
        <CardDescription>
       Kohli Goes Down the ground!!
       Kohli Goes Out of the ground!!
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button className="w-full">Add to Cart</Button>
      </CardFooter>
    </Card>
 
      </div>
      </>


    /* </ProtectedRoute> */
  );
}
