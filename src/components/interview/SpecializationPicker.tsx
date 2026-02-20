
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Code, Zap, Settings, Cpu, Microscope } from 'lucide-react';

const SPECIALIZATIONS = [
  { id: 'Software Engineering', name: 'Software', icon: Code, desc: 'Algorithms, Architecture, Frontend/Backend' },
  { id: 'Electrical Engineering', name: 'Electrical', icon: Zap, desc: 'Circuits, Power, Digital Logic' },
  { id: 'Mechanical Engineering', name: 'Mechanical', icon: Settings, desc: 'Thermodynamics, CAD, Materials' },
  { id: 'Chemical Engineering', name: 'Chemical', icon: Microscope, desc: 'Process Control, Kinetics' },
  { id: 'Computer Engineering', name: 'Computer', icon: Cpu, desc: 'Hardware design, Embedded Systems' },
];

export default function SpecializationPicker({ 
  onStart, 
  loading 
}: { 
  onStart: (spec: string) => void, 
  loading: boolean 
}) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold font-headline">Select Your Specialization</h1>
        <p className="text-muted-foreground">We'll generate technical questions specific to your field.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SPECIALIZATIONS.map((spec) => (
          <Card key={spec.id} className="hover:border-primary transition-colors cursor-pointer" onClick={() => !loading && onStart(spec.id)}>
            <CardHeader className="flex flex-row items-center space-x-4">
              <div className="p-3 bg-secondary rounded-xl text-primary">
                <spec.icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-lg">{spec.name}</CardTitle>
                <CardDescription className="text-xs line-clamp-1">{spec.desc}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {loading && (
        <div className="flex flex-col items-center space-y-4 pt-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="font-medium animate-pulse">Generating your technical assessment...</p>
        </div>
      )}
    </div>
  );
}
