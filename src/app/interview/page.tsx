
'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import SpecializationPicker from '@/components/interview/SpecializationPicker';
import InterviewSession from '@/components/interview/InterviewSession';
import { generateInterviewQuestions } from '@/ai/flows/generate-interview-questions-flow';
import { toast } from '@/hooks/use-toast';

export default function InterviewPage() {
  const [step, setStep] = useState<'picker' | 'session'>('picker');
  const [specialization, setSpecialization] = useState<string>('');
  const [questions, setQuestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleStart = async (selectedSpec: string) => {
    setLoading(true);
    setSpecialization(selectedSpec);
    try {
      const result = await generateInterviewQuestions({ specialization: selectedSpec, numberOfQuestions: 3 });
      setQuestions(result.questions);
      setStep('session');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate questions. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        {step === 'picker' ? (
          <SpecializationPicker onStart={handleStart} loading={loading} />
        ) : (
          <InterviewSession specialization={specialization} questions={questions} />
        )}
      </main>
    </div>
  );
}
