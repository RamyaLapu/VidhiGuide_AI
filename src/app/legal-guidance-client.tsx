"use client";

import { useFormState } from "react-dom";
import { handleLegalQuery, type LegalAnalysisState } from "@/app/actions";
import { QueryForm } from "@/components/query-form";
import { QueryResults } from "@/components/query-results";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const initialState: LegalAnalysisState = {
  result: undefined,
  error: undefined,
};

export function LegalGuidanceClient() {
  const [state, formAction] = useFormState(handleLegalQuery, initialState);
  const { toast } = useToast();
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        title: "Analysis Failed",
        description: state.error,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  // Scroll to results when they appear
  useEffect(() => {
    if (state.result && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [state.result, state.timestamp]);

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
          VidhiGuide AI
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your AI-powered guide to understanding Indian law.
        </p>
        <p className="text-sm text-muted-foreground">
          Enter a legal problem below, and our AI will provide relevant
          constitutional articles, laws, and a simplified explanation.
        </p>
      </section>

      <Card className="mb-12 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Describe Your Legal Issue
          </CardTitle>
          <CardDescription>
            For example: "My employer is not paying my salary on time."
          </CardDescription>
        </CardHeader>
        <CardContent>
          <QueryForm action={formAction} />
        </CardContent>
      </Card>

      <div ref={resultsRef}>
        {state.result && (
          <QueryResults result={state.result} key={state.timestamp} />
        )}
      </div>
    </div>
  );
}
