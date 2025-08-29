"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GreetingSuggester } from "@/components/greetme/greeting-suggester";

export default function Home() {
  const [greeting, setGreeting] = useState("Hello, World!");

  const toggleGreeting = () => {
    setGreeting((prev) =>
      prev === "Hello, World!" ? "Hello, Universe!" : "Hello, World!"
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-secondary/20 font-body">
      <main className="flex-grow flex flex-col items-center justify-center p-4 text-center">
        <div className="space-y-6">
          <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter text-primary animate-fade-in-down">
            {greeting}
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            A simple, interactive app to display a welcoming greeting. Try
            toggling it or ask our AI for a new idea!
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Button onClick={toggleGreeting} size="lg">
            Toggle Greeting
          </Button>
          <GreetingSuggester
            currentGreeting={greeting}
            setGreeting={setGreeting}
          />
        </div>
      </main>
      <footer className="py-6 px-4 text-center text-muted-foreground text-sm">
        GreetMe v1.0.0
      </footer>
    </div>
  );
}
