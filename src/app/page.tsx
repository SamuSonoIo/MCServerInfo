"use client";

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
    <div className="flex min-h-screen items-center justify-center bg-background">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="text-4xl font-bold text-foreground">Welcome to Next Template</h1>
          
          <div className="rounded-lg bg-card border border-border p-6 shadow-sm">
            {isLoading && (
              <p className="text-muted-foreground">Loading tRPC...</p>
            )}
            {data && (
              <p className="text-card-foreground">
                <strong className="text-primary">tRPC:</strong> {data.greeting}
              </p>
            )}
            {error && (
              <p className="text-destructive">Error: {error.message}</p>
            )}
          </div>

          <div className="rounded-lg bg-card border border-border p-6 shadow-sm w-full">
            {isPending && (
              <p className="text-muted-foreground">Checking session...</p>
            )}
            {session ? (
              <div className="space-y-4">
                <p className="text-card-foreground">
                  <strong className="text-primary">Logged in as:</strong> {session.user.email}
                </p>
                <button
                  onClick={handleSignOut}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-muted-foreground">Not logged in</p>
                
                {!showSignUp ? (
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground">Sign In</h2>
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                    <button
                      type="submit"
                      disabled={isSigningIn}
                      className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                      {isSigningIn ? "Signing in..." : "Sign In"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSignUp(true)}
                      className="w-full px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
                    >
                      Create Account
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground">Sign Up</h2>
                    <input
                      type="text"
                      placeholder="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                    <button
                      type="submit"
                      disabled={isSigningUp}
                      className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                      {isSigningUp ? "Signing up..." : "Sign Up"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSignUp(false)}
                      className="w-full px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
                    >
                      Back to Sign In
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}