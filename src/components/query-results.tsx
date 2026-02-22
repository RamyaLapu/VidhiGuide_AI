"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Landmark,
  Gavel,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  ListChecks,
  FileText,
} from "lucide-react";
import type { LegalAnalysisState } from "@/app/actions";

interface QueryResultsProps {
  result: NonNullable<LegalAnalysisState["result"]>;
}

export function QueryResults({ result }: QueryResultsProps) {
  return (
    <div className="space-y-8">
      <Card className="shadow-md border-primary/20 animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <Landmark className="h-8 w-8 text-primary flex-shrink-0" />
          <CardTitle className="font-headline text-xl sm:text-2xl">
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

      <Card className="shadow-md border-primary/20 animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-100">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <Gavel className="h-8 w-8 text-primary flex-shrink-0" />
          <CardTitle className="font-headline text-xl sm:text-2xl">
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

      <Card className="bg-primary/5 shadow-md border-accent/30 animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-200">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <Lightbulb className="h-8 w-8 text-accent flex-shrink-0" />
          <CardTitle className="font-headline text-xl sm:text-2xl text-primary">
            Simplified Explanation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-base leading-relaxed text-foreground/90">
            {result.explanation}
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-md border-primary/20 animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-300">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <ListChecks className="h-8 w-8 text-primary flex-shrink-0" />
          <CardTitle className="font-headline text-xl sm:text-2xl">
            Recommended Next Steps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                Consult with a qualified lawyer to discuss the specifics of your
                case.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                Gather all relevant documents, emails, messages, and any other
                evidence related to your issue.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                Do not sign any documents without legal consultation.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                Keep a detailed record of all conversations and events.
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="shadow-md border-primary/20 animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-400">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <FileText className="h-8 w-8 text-primary flex-shrink-0" />
          <CardTitle className="font-headline text-xl sm:text-2xl">
            Documents for Filing an FIR
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            If your issue requires police involvement, here are some documents
            you may need to file a First Information Report (FIR):
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                A written application detailing the incident.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                Your identity proof (e.g., Aadhaar Card, Voter ID, Passport).
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">Proof of address.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                Any available evidence related to the complaint (photos, videos,
                documents).
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                In case of physical injury, a medical report is crucial.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">
                Your contact details (phone number, email address).
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Alert className="animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-500">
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
