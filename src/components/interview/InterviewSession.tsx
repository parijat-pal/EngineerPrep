
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Video, Square, Play, RefreshCcw, CheckCircle, ChevronRight, MessageCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function InterviewSession({ 
  specialization, 
  questions 
}: { 
  specialization: string, 
  questions: string[] 
}) {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'recording' | 'review'>('idle');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    if (status === 'idle') {
      startCamera();
    }
  }, [status]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const startRecording = () => {
    if (!videoRef.current?.srcObject) return;
    
    chunksRef.current = [];
    const stream = videoRef.current.srcObject as MediaStream;
    const recorder = new MediaRecorder(stream);
    
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      setRecordedVideo(URL.createObjectURL(blob));
      setStatus('review');
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setIsRecording(true);
    setStatus('recording');
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setRecordedVideo(null);
      setStatus('idle');
    } else {
      router.push(`/review/new?specialization=${encodeURIComponent(specialization)}`);
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Engineering Interview: {specialization}</h2>
          <h1 className="text-2xl font-bold font-headline">Question {currentIndex + 1} of {questions.length}</h1>
        </div>
        <div className="w-48">
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-2 border-primary/20 shadow-lg bg-white overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <div className="mt-1 p-2 bg-primary/10 rounded-full">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <p className="text-xl font-medium leading-relaxed">{questions[currentIndex]}</p>
              </div>
            </CardContent>
          </Card>

          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
            {status === 'review' && recordedVideo ? (
              <video src={recordedVideo} controls className="w-full h-full object-cover" />
            ) : (
              <video ref={videoRef} autoPlay muted className="w-full h-full object-cover" />
            )}
            
            {status === 'recording' && (
              <div className="absolute top-4 left-4 flex items-center space-x-2 bg-destructive/90 text-white px-3 py-1 rounded-full animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-sm font-bold">REC</span>
              </div>
            )}
          </div>

          <div className="flex justify-center items-center space-x-4">
            {status === 'idle' && (
              <Button size="lg" onClick={startRecording} className="bg-primary hover:bg-primary/90 text-white rounded-full h-16 w-16 shadow-lg">
                <Video className="h-8 w-8" />
              </Button>
            )}
            {status === 'recording' && (
              <Button size="lg" onClick={stopRecording} variant="destructive" className="rounded-full h-16 w-16 shadow-lg">
                <Square className="h-8 w-8" />
              </Button>
            )}
            {status === 'review' && (
              <div className="flex space-x-4">
                <Button size="lg" onClick={() => setStatus('idle')} variant="outline" className="rounded-full">
                  <RefreshCcw className="mr-2 h-4 w-4" /> Redo
                </Button>
                <Button size="lg" onClick={nextQuestion} className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full">
                  {currentIndex === questions.length - 1 ? 'Finish & Review' : 'Next Question'}
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Interview Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <p>Use the STAR method (Situation, Task, Action, Result) for behavioral aspects.</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <p>Explain your thought process clearly; interviewers care more about how you think than the final answer.</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <p>Maintain good eye contact with the camera to simulate real interaction.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
