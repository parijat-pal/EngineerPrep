'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating technical interview questions.
 *
 * - generateInterviewQuestions - An exported function to call the Genkit flow.
 * - GenerateInterviewQuestionsInput - The input type for the flow, specifying the engineering specialization and number of questions.
 * - GenerateInterviewQuestionsOutput - The output type for the flow, containing a list of generated questions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Zod schema for the input to the generateInterviewQuestions flow.
 */
const GenerateInterviewQuestionsInputSchema = z.object({
  specialization: z
    .string()
    .describe(
      'The engineering specialization for which to generate interview questions (e.g., "Software Engineering", "Electrical Engineering", "Mechanical Engineering").'
    ),
  numberOfQuestions: z
    .number()
    .default(5)
    .describe('The number of interview questions to generate.'),
});

/**
 * TypeScript type for the input to the generateInterviewQuestions flow.
 */
export type GenerateInterviewQuestionsInput = z.infer<
  typeof GenerateInterviewQuestionsInputSchema
>;

/**
 * Zod schema for the output of the generateInterviewQuestions flow.
 */
const GenerateInterviewQuestionsOutputSchema = z.object({
  questions: z
    .array(z.string())
    .describe(
      'A list of technical interview questions relevant to the specified specialization.'
    ),
});

/**
 * TypeScript type for the output of the generateInterviewQuestions flow.
 */
export type GenerateInterviewQuestionsOutput = z.infer<
  typeof GenerateInterviewQuestionsOutputSchema
>;

/**
 * Defines a Genkit prompt to generate technical interview questions.
 * The prompt acts as an expert technical interviewer.
 */
const generateInterviewQuestionsPrompt = ai.definePrompt({
  name: 'generateInterviewQuestionsPrompt',
  input: {schema: GenerateInterviewQuestionsInputSchema},
  output: {schema: GenerateInterviewQuestionsOutputSchema},
  prompt: `You are an expert technical interviewer for {{specialization}} positions. Your task is to generate {{numberOfQuestions}} technical interview questions that are highly relevant to the {{specialization}} field.

The questions should cover core concepts, problem-solving skills, and practical applications within the {{specialization}} domain. Ensure the questions are challenging but fair for an engineering student.

Format the output as a JSON array of strings, where each string is a single question.

Example for Software Engineering:
[
  "Explain the differences between SQL and NoSQL databases.",
  "Describe a scenario where you would use a linked list over an array.",
  "How do you handle error logging in a production environment?",
  "Design a caching system for a frequently accessed API endpoint.",
  "What is polymorphism and how is it implemented in object-oriented programming?"
]

Generate {{numberOfQuestions}} questions for the {{specialization}} specialization:
`,
});

/**
 * Defines a Genkit flow to orchestrate the generation of interview questions.
 * It calls the `generateInterviewQuestionsPrompt` with the provided input.
 */
const generateInterviewQuestionsFlow = ai.defineFlow(
  {
    name: 'generateInterviewQuestionsFlow',
    inputSchema: GenerateInterviewQuestionsInputSchema,
    outputSchema: GenerateInterviewQuestionsOutputSchema,
  },
  async (input) => {
    const {output} = await generateInterviewQuestionsPrompt(input);
    return output!;
  }
);

/**
 * Public wrapper function to call the Genkit flow for generating interview questions.
 *
 * @param input - The input containing the engineering specialization and desired number of questions.
 * @returns A promise that resolves to an object containing a list of generated interview questions.
 */
export async function generateInterviewQuestions(
  input: GenerateInterviewQuestionsInput
): Promise<GenerateInterviewQuestionsOutput> {
  return generateInterviewQuestionsFlow(input);
}
