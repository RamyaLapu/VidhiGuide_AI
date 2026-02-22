"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Landmark,
  Gavel,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import type { LegalAnalysisState } from "@/app/actions";

interface QueryResultsProps {
  result: NonNullable<LegalAnalysisState["result"]>;
}

export function QueryResults({ result }: QueryResultsProps) {
  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <Card className="shadow-md border-primary/20">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <Landmark className="h-8 w-8 text-primary flex-shrink-0" />
          <CardTitle className="font-headline text-2xl">
            Relevant Constitutional Articles
          </CardTitle>
        </CardHeader>
        <CardContent>
          {result.articles.length > 0 ? (
            <ul className="space-y-3">
              {result.articles.map((article, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{article}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              No specific constitutional articles were identified.
            </p>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-md border-primary/20">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <Gavel className="h-8 w-8 text-primary flex-shrink-0" />
          <CardTitle className="font-headline text-2xl">
            Applicable Laws & Acts
          </CardTitle>
        </CardHeader>
        <CardContent>
          {result.acts.length > 0 ? (
            <ul className="space-y-3">
              {result.acts.map((act, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{act}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              No specific laws or acts were identified.
            </p>
          )}
        </CardContent>
      </Card>

      <Card className="bg-primary/5 shadow-md border-accent/30">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <Lightbulb className="h-8 w-8 text-accent flex-shrink-0" />
          <CardTitle className="font-headline text-2xl text-primary">
            Simplified Explanation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-base leading-relaxed text-foreground/90">
            {result.explanation}
          </p>
        </CardContent>
      </Card>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle className="font-bold">Legal Disclaimer</AlertTitle>
        <AlertDescription>
          This information is for educational purposes only and not a substitute
          for professional legal advice. Please consult a qualified lawyer for
          specific legal guidance.
        </AlertDescription>
      </Alert>
    </div>
  );
}
