'use server';
/**
 * @fileOverview A Genkit flow for providing AI-generated feedback on a transcribed interview response.
 *
 * - provideAIFeedbackOnResponse - A function that handles the AI feedback generation process.
 * - ProvideAIFeedbackOnResponseInput - The input type for the provideAIFeedbackOnResponse function.
 * - ProvideAIFeedbackOnResponseOutput - The return type for the provideAIFeedbackOnResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideAIFeedbackOnResponseInputSchema = z.object({
  transcribedAnswer: z
    .string()
    .describe('The transcribed text of the candidate&#x27;s spoken answer.'),
  specialization: z
    .string()
    .describe('The engineering specialization the interview question belongs to.'),
  question: z.string().describe('The interview question the candidate responded to.'),
});
export type ProvideAIFeedbackOnResponseInput = z.infer<
  typeof ProvideAIFeedbackOnResponseInputSchema
>;

const ProvideAIFeedbackOnResponseOutputSchema = z.object({
  clarityFeedback: z.string().describe('Feedback on the clarity and coherence of the answer.'),
  technicalAccuracyFeedback: z
    .string()
    .describe('Feedback on the technical accuracy and correctness of the content.'),
  areasForImprovement: z
    .string()
    .describe('Suggestions for improving the answer, covering content, structure, and delivery.'),
  overallScore: z
    .number()
    .min(1)
    .max(5)
    .describe('An overall score for the answer, from 1 (poor) to 5 (excellent).'),
});
export type ProvideAIFeedbackOnResponseOutput = z.infer<
  typeof ProvideAIFeedbackOnResponseOutputSchema
>;

export async function provideAIFeedbackOnResponse(
  input: ProvideAIFeedbackOnResponseInput
): Promise<ProvideAIFeedbackOnResponseOutput> {
  return provideAIFeedbackOnResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideAIFeedbackOnResponsePrompt',
  input: {schema: ProvideAIFeedbackOnResponseInputSchema},
  output: {schema: ProvideAIFeedbackOnResponseOutputSchema},
  prompt: `You are an expert technical interviewer providing constructive feedback to an engineering student.

The student is interviewing for a {{{specialization}}} engineering role.

Here is the question they were asked:
Question: {{{question}}}

Here is their transcribed answer:
Transcribed Answer: {{{transcribedAnswer}}}

Provide detailed feedback on the student's answer, focusing on the following aspects:

1.  **Clarity and Coherence**: Evaluate how clear, well-structured, and easy to understand the answer was.
2.  **Technical Accuracy**: Assess the correctness and depth of technical information provided. Point out any inaccuracies or areas where more detail was needed.
3.  **Areas for Improvement**: Suggest specific ways the student could improve their answer, including content, presentation, and technical depth.

Provide an overall score from 1 to 5, where 1 is poor and 5 is excellent.

Ensure your feedback is professional, encouraging, and actionable.`,
});

const provideAIFeedbackOnResponseFlow = ai.defineFlow(
  {
    name: 'provideAIFeedbackOnResponseFlow',
    inputSchema: ProvideAIFeedbackOnResponseInputSchema,
    outputSchema: ProvideAIFeedbackOnResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
