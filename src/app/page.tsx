"use client";

import Image from "next/image";
import { trpc } from "@/lib/trpc";
import { useSession, signIn, signOut, signUp } from "@/lib/auth-client";
import { useState } from "react";

export default function Home() {
  const { data: session, isPending } = useSession();
  const { data, isLoading, error } = trpc.hello.useQuery({
    text: "client",
  });
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigningIn(true);
    try {
      await signIn.email({
        email,
        password,
      });
    } catch (err) {
      console.error("Errore login:", err);
      alert("Errore login. Controlla email/password o registrati prima.");
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigningUp(true);
    try {
      await signUp.email({
        email,
        password,
        name,
      });
      alert("Registrazione completata! Ora puoi fare login.");
      setShowSignUp(false);
    } catch (err) {
      console.error("Errore registrazione:", err);
      alert("Errore registrazione. Riprova.");
    } finally {
      setIsSigningUp(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
  };
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <div className="rounded-lg bg-zinc-100 dark:bg-zinc-900 p-4">
            {data && (
              <p className="text-zinc-900 dark:text-zinc-100">
                <strong>tRPC:</strong> {data.greeting}
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}