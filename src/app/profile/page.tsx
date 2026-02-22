'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { doc, collection, query, orderBy } from 'firebase/firestore';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface QueryHistoryItem {
  id: string;
  queryText: string;
  explanation: string;
  matchedArticleIds: string[];
  matchedActIds: string[];
  timestamp: {
    toDate: () => Date;
  };
}

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData, isLoading: isProfileLoading } = useDoc(userDocRef);

  const queryHistoryQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'user_queries'), orderBy('timestamp', 'desc'));
  }, [firestore, user]);

  const { data: queryHistory, isLoading: isHistoryLoading } = useCollection<QueryHistoryItem>(queryHistoryQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [isUserLoading, user, router]);

  if (isUserLoading || !user) {
    return (
       <div className="flex min-h-screen flex-col bg-background font-body text-foreground">
        <Header />
        <main className="flex-1 flex items-center justify-center">
            <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                </div>
            </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background font-body text-foreground">
      <Header />
      <main className="flex-1 container max-w-4xl mx-auto px-4 py-8 md:py-12 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl sm:text-2xl">User Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isProfileLoading ? (
                 <div className="space-y-2">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-1/4" />
                </div>
            ) : userData ? (
              <div>
                <p><strong>Name:</strong> {userData.name}</p>
                <p><strong>Username:</strong> {userData.username}</p>
                <p><strong>Email:</strong> {userData.email}</p>
                <p><strong>Phone:</strong> {userData.phoneNumber}</p>
                 <p><strong>Role:</strong> {userData.role}</p>
              </div>
            ) : (
                <p>Could not load profile information.</p>
            )}
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl sm:text-2xl">Query History</CardTitle>
            </CardHeader>
            <CardContent>
                {isHistoryLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ) : queryHistory && queryHistory.length > 0 ? (
                    <Accordion type="single" collapsible className="w-full">
                        {queryHistory.map((item) => (
                            <AccordionItem value={item.id} key={item.id}>
                                <AccordionTrigger>
                                    <div className="flex flex-1 items-center justify-between gap-4 pr-2">
                                        <p className="truncate text-left">{item.queryText}</p>
                                        <p className="text-sm text-muted-foreground flex-shrink-0">
                                            {new Date(item.timestamp?.toDate()).toLocaleDateString()}
                                        </p>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="space-y-6 pt-4">
                                    <div className="space-y-2">
                                        <h4 className="font-semibold text-primary">Simplified Explanation</h4>
                                        <p className="text-muted-foreground">{item.explanation}</p>
                                    </div>

                                    {item.matchedArticleIds && item.matchedArticleIds.length > 0 && (
                                        <div className="space-y-2">
                                            <h4 className="font-semibold text-primary">Relevant Constitutional Articles</h4>
                                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                                {item.matchedArticleIds.map((article, index) => (
                                                    <li key={index}>{article}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    
                                    {item.matchedActIds && item.matchedActIds.length > 0 && (
                                        <div className="space-y-2">
                                            <h4 className="font-semibold text-primary">Applicable Laws & Acts</h4>
                                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                                {item.matchedActIds.map((act, index) => (
                                                    <li key={index}>{act}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                ) : (
                    <p className="text-muted-foreground">You have no past queries.</p>
                )}
            </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
