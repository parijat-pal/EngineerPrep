
'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { toast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Trophy, Send, ArrowLeft } from 'lucide-react';

function ReviewForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const specialization = searchParams.get('specialization') || 'Engineering';
  
  const [reflection, setReflection] = useState('');
  const [confidence, setConfidence] = useState([3]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!reflection.trim()) {
      toast({ title: "Error", description: "Please share your reflection before submitting.", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        specialization,
        reflection,
        confidence: confidence[0],
        timestamp: serverTimestamp(),
      });
      toast({ title: "Success!", description: "Your interview session has been saved." });
      router.push('/');
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to save review.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => router.back()} className="rounded-full">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        <h1 className="text-3xl font-bold font-headline">Performance Review</h1>
      </div>

      <Card className="shadow-xl">
        <CardHeader className="text-center bg-secondary/30 pb-10">
          <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4">
            <Trophy className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Great Work!</CardTitle>
          <CardDescription>You've completed your {specialization} interview session.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 pt-8">
          <div className="space-y-4">
            <Label htmlFor="confidence" className="text-base font-semibold">How confident do you feel about your technical answers?</Label>
            <div className="pt-2">
              <Slider 
                id="confidence"
                value={confidence} 
                onValueChange={setConfidence} 
                max={5} 
                min={1} 
                step={1}
                className="mb-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground font-medium">
                <span>Needs Work</span>
                <span>Feeling Good</span>
                <span>Nailed It</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Label htmlFor="reflection" className="text-base font-semibold">Self-Reflection</Label>
            <Textarea 
              id="reflection"
              placeholder="What went well? Where did you stumble? How can you improve for next time?" 
              className="min-h-[150px] resize-none text-base"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
            />
          </div>

          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-lg font-bold" 
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? 'Saving...' : 'Finalize & Save Session'}
            <Send className="ml-2 h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function NewReviewPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <Suspense fallback={<div>Loading...</div>}>
          <ReviewForm />
        </Suspense>
      </main>
    </div>
  );
}
