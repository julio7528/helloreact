"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { getAISuggestion } from "@/app/actions";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type GreetingSuggesterProps = {
  currentGreeting: string;
  setGreeting: (greeting: string) => void;
};

export function GreetingSuggester({
  currentGreeting,
  setGreeting,
}: GreetingSuggesterProps) {
  const [open, setOpen] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchSuggestion = async () => {
    setIsLoading(true);
    try {
      const result = await getAISuggestion(currentGreeting);
      setSuggestion(result.suggestedGreeting);
    } catch (error) {
      console.error("Failed to get suggestion:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "Couldn't get a suggestion from the AI. Please try again.",
      });
      setOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      setSuggestion(""); // Clear old suggestion
      fetchSuggestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleUseSuggestion = () => {
    if (suggestion) {
      setGreeting(suggestion);
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg">
          Suggest Greeting
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>AI Greeting Suggestion</DialogTitle>
          <DialogDescription>
            Here's a fresh idea. Like it? Use it! Or get another one.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 my-4 min-h-[8rem] flex items-center justify-center rounded-lg bg-secondary">
          {isLoading ? (
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          ) : (
            <p className="text-xl font-semibold text-center text-secondary-foreground p-4">
              {suggestion}
            </p>
          )}
        </div>
        <DialogFooter className="flex-col sm:flex-row sm:justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={fetchSuggestion} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Another
          </Button>
          <Button onClick={handleUseSuggestion} disabled={!suggestion || isLoading}>
            Use Greeting
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
