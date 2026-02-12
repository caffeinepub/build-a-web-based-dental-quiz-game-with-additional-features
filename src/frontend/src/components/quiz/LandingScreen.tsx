import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Play, Clock } from 'lucide-react';

interface LandingScreenProps {
  onStart: (duration: number) => void;
}

export default function LandingScreen({ onStart }: LandingScreenProps) {
  const [timerDuration, setTimerDuration] = useState(20);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="relative rounded-2xl overflow-hidden shadow-soft">
        <img
          src="/assets/generated/dental-hero-banner.dim_1600x600.png"
          alt="Dental Quiz Hero"
          className="w-full h-48 sm:h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
          <div className="p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Dental Health Quiz
            </h1>
            <p className="text-lg text-muted-foreground">
              Test your knowledge and keep your smile bright!
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <img
                src="/assets/generated/tooth-mascot.dim_512x512.png"
                alt="Tooth Mascot"
                className="w-16 h-16 object-contain"
              />
              <div>
                <CardTitle>Ready to Play?</CardTitle>
                <CardDescription>Answer questions about dental health</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="timer" className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Time per question
                </Label>
                <span className="text-sm font-medium">{timerDuration}s</span>
              </div>
              <Slider
                id="timer"
                min={10}
                max={60}
                step={5}
                value={[timerDuration]}
                onValueChange={(value) => setTimerDuration(value[0])}
                className="w-full"
              />
            </div>

            <Button onClick={() => onStart(timerDuration)} size="lg" className="w-full gap-2">
              <Play className="w-5 h-5" />
              Start Quiz
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold">
                1
              </div>
              <p className="text-muted-foreground">
                Answer multiple-choice questions about dental health
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold">
                2
              </div>
              <p className="text-muted-foreground">
                Each question has a time limit - answer before time runs out!
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold">
                3
              </div>
              <p className="text-muted-foreground">
                Get instant feedback and see your final score
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold">
                4
              </div>
              <p className="text-muted-foreground">
                Sign in to save your attempts and compete on the leaderboard!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
