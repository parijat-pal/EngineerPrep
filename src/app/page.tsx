
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlayCircle, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-interview');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <section className="relative py-20 bg-gradient-to-b from-white to-background">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-headline font-extrabold text-foreground leading-tight">
                Master Your Next <span className="text-primary">Technical Interview</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                The ultimate practice platform for engineering students. Simulate real-world technical interviews, record your responses, and get AI-powered feedback.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/interview">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                    Start Practicing <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-accent text-accent-foreground hover:bg-accent/10">
                  View Demo
                </Button>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-muted min-h-[400px] flex items-center justify-center">
              {heroImage?.imageUrl ? (
                <>
                  <Image 
                    src={heroImage.imageUrl} 
                    alt={heroImage.description}
                    width={1200}
                    height={600}
                    className="object-cover"
                    priority
                    data-ai-hint={heroImage.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent" />
                </>
              ) : (
                <div className="text-muted-foreground font-medium">Loading preview...</div>
              )}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-headline font-bold mb-4">Core Features</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to land your dream engineering job at top tech companies.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Specialized Questions',
                  description: 'Questions tailored to your field: Software, Mechanical, Electrical, and more.',
                  icon: Zap,
                },
                {
                  title: 'Video Recording',
                  description: 'Record yourself explaining complex technical concepts and review your body language.',
                  icon: PlayCircle,
                },
                {
                  title: 'AI Feedback',
                  description: 'Receive instant analysis on your technical accuracy and communication clarity.',
                  icon: ShieldCheck,
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-muted py-8 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} EngineerPrep. Built for the future of engineering.
        </div>
      </footer>
    </div>
  );
}
