"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Search, Loader2 } from "lucide-react";
import React from "react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Search className="mr-2 h-4 w-4" />
          Analyze Query
        </>
      )}
    </Button>
  );
}

export function QueryForm({
  action,
}: {
  action: (formData: FormData) => void;
}) {
  const formRef = React.useRef<HTMLFormElement>(null);

  const handleAction = (formData: FormData) => {
    // Check if textarea is empty, if so don't submit
    const query = formData.get('query') as string;
    if (!query || query.trim().length < 10) {
      // Basic client-side validation, though server-side is the source of truth
      return;
    }
    action(formData);
  };


  return (
    <form ref={formRef} action={handleAction} className="space-y-4">
      <Textarea
        name="query"
        placeholder="Describe your situation here..."
        className="min-h-[120px] text-base"
        required
        minLength={10}
      />
      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
