import { useState } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, Trophy, AlertCircle } from 'lucide-react';
import ReviewAnswers from './ReviewAnswers';
import type { Question } from '../../backend';

interface UserAnswer {
  questionIndex: number;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
}

interface ResultsScreenProps {
  score: number;
  total: number;
  userAnswers: UserAnswer[];
  questions: Question[];
  onRestart: () => void;
}

export default function ResultsScreen({
  score,
  total,
  userAnswers,
  questions,
  onRestart,
}: ResultsScreenProps) {
  const { identity } = useInternetIdentity();
  const [showReview, setShowReview] = useState(false);

  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (percentage === 100) {
      return {
        title: 'Perfect Score! 🎉',
        message: "You're a dental superstar! Keep up the excellent work with your oral health.",
        variant: 'default' as const,
      };
    } else if (percentage >= 70) {
      return {
        title: 'Great Job! 👏',
        message: 'You have a solid understanding of dental health. Brush up on a few more facts and you\'ll be an expert!',
        variant: 'default' as const,
      };
    } else if (percentage >= 50) {
      return {
        title: 'Good Effort! 💪',
        message: 'You\'re on the right track! Keep learning about dental health to improve your score.',
        variant: 'secondary' as const,
      };
    } else {
      return {
        title: 'Keep Learning! 📚',
        message: 'Regular brushing, flossing, and check-ups are key to a healthy smile. Review the answers to learn more!',
        variant: 'secondary' as const,
      };
    }
  };

  const result = getMessage();

  if (showReview) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Review Your Answers</h2>
          <Button onClick={() => setShowReview(false)} variant="outline">
            Back to Results
          </Button>
        </div>
        <ReviewAnswers userAnswers={userAnswers} questions={questions} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <Card className="shadow-soft">
        <CardHeader className="text-center pb-4">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-3xl">{result.title}</CardTitle>
          <CardDescription className="text-base mt-2">{result.message}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-6xl font-bold text-primary mb-2">
              {score}/{total}
            </div>
            <Badge variant={result.variant} className="text-base px-4 py-1">
              {percentage}% Correct
            </Badge>
          </div>

          {!identity && (
            <div className="bg-accent/20 border border-accent rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-accent-foreground mb-1">
                  Sign in to save your progress!
                </p>
                <p className="text-muted-foreground">
                  Your attempt wasn't saved. Sign in to track your history and compete on the leaderboard.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={() => setShowReview(true)} variant="outline" className="flex-1">
              Review Answers
            </Button>
            <Button onClick={onRestart} className="flex-1 gap-2">
              <RotateCcw className="w-4 h-4" />
              Play Again
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
