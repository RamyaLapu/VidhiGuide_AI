"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { handleLegalQuery, type LegalAnalysisState } from "@/app/actions";
import { QueryForm } from "@/components/query-form";
import { QueryResults } from "@/components/query-results";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { collection, serverTimestamp } from "firebase/firestore";

const initialState: LegalAnalysisState = {
  result: undefined,
  error: undefined,
};

export function LegalGuidanceClient() {
  const [state, formAction] = useActionState(handleLegalQuery, initialState);
  const { toast } = useToast();
  const resultsRef = useRef<HTMLDivElement>(null);
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [isUserLoading, user, router]);

  useEffect(() => {
    if (state.error) {
      toast({
        title: "Analysis Failed",
        description: state.error,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  // Scroll to results and save to history
  useEffect(() => {
    if (state.result && user && firestore) {
      // Save query to history
      const queryHistoryRef = collection(firestore, 'users', user.uid, 'user_queries');
      const historyData = {
        userId: user.uid,
        queryText: state.result.query,
        matchedArticleIds: state.result.articles,
        matchedActIds: state.result.acts,
        explanation: state.result.explanation,
        timestamp: serverTimestamp(),
      };
      addDocumentNonBlocking(queryHistoryRef, historyData);

      // Scroll to results
      if (resultsRef.current) {
        resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [state.result, state.timestamp, user, firestore]);

  if (isUserLoading || !user) {
    return (
       <div className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
         <section className="text-center mb-12 space-y-4">
           <Skeleton className="h-12 w-1/2 mx-auto" />
           <Skeleton className="h-6 w-3/4 mx-auto" />
           <Skeleton className="h-5 w-full mx-auto" />
         </section>

         <Card className="mb-12 shadow-lg">
           <CardHeader>
             <Skeleton className="h-8 w-1/3" />
             <Skeleton className="h-4 w-2/3 mt-2" />
           </CardHeader>
           <CardContent>
             <Skeleton className="h-24 w-full" />
             <div className="flex justify-end mt-4">
               <Skeleton className="h-11 w-32" />
             </div>
           </CardContent>
         </Card>
       </div>
    );
  }


  return (
    <div className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
      <section className="text-center mb-12 animate-in fade-in-0 slide-in-from-top-10 duration-500">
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

      <Card className="mb-12 shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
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
