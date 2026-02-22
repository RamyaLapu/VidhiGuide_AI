"use server";

import { z } from "zod";
import { interpretLegalQuery } from "@/ai/flows/ai-powered-legal-query-interpretation-flow";
import {
  generateSimplifiedLegalExplanation,
  type SimplifiedLegalExplanationGenerationInput,
} from "@/ai/flows/simplified-legal-explanation-generation";

const querySchema = z.object({
  query: z
    .string()
    .min(10, "Please describe your legal problem in more detail."),
});

export interface LegalAnalysisState {
  result?: {
    query: string;
    articles: string[];
    acts: string[];
    explanation: string;
  };
  error?: string;
  timestamp?: number;
}

export async function handleLegalQuery(
  prevState: LegalAnalysisState,
  formData: FormData
): Promise<LegalAnalysisState> {
  const query = formData.get("query");
  const validatedFields = querySchema.safeParse({ query });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.query?.join(", "),
    };
  }

  const userQuery = validatedFields.data.query;

  try {
    const interpretation = await interpretLegalQuery({ userQuery });

    if (
      !interpretation.relevantConstitutionalArticleNumbers?.length &&
      !interpretation.relevantLegalActNames?.length
    ) {
      return {
        error:
          "We couldn't find any relevant legal articles for your query. Please try rephrasing.",
      };
    }

    const explanationInput: SimplifiedLegalExplanationGenerationInput = {
      userQuery: userQuery,
      relevantArticles:
        interpretation.relevantConstitutionalArticleNumbers.map(
          (articleStr) => {
            const match = articleStr.match(/Article ([\w\d()]+)\s*-\s*(.*)/);
            return {
              articleNumber: match ? match[1] : articleStr,
              description: match ? match[2] : "",
            };
          }
        ),
      applicableLaws: interpretation.relevantLegalActNames.map((actName) => ({
        actName: actName,
        description: "",
      })),
    };

    const explanationResult = await generateSimplifiedLegalExplanation(
      explanationInput
    );

    return {
      result: {
        query: userQuery,
        articles: interpretation.relevantConstitutionalArticleNumbers,
        acts: interpretation.relevantLegalActNames,
        explanation: explanationResult.simplifiedExplanation,
      },
      timestamp: Date.now(),
    };
  } catch (e) {
    console.error(e);
    return {
      error:
        "An unexpected error occurred while analyzing your query. Please try again later.",
    };
  }
}
