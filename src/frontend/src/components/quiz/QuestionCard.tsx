import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import type { Question } from '../../backend';

interface QuestionCardProps {
  question: Question;
  onAnswer: (index: number) => void;
  selectedIndex: number | null;
  isLocked: boolean;
  showFeedback: boolean;
}

export default function QuestionCard({
  question,
  onAnswer,
  selectedIndex,
  isLocked,
  showFeedback,
}: QuestionCardProps) {
  const correctIndex = Number(question.correctAnswerIndex);

  const getButtonVariant = (index: number) => {
    if (!showFeedback) {
      return selectedIndex === index ? 'default' : 'outline';
    }

    if (index === correctIndex) {
      return 'default';
    }

    if (selectedIndex === index && index !== correctIndex) {
      return 'destructive';
    }

    return 'outline';
  };

  const getButtonIcon = (index: number) => {
    if (!showFeedback) return null;

    if (index === correctIndex) {
      return <Check className="w-5 h-5" />;
    }

    if (selectedIndex === index && index !== correctIndex) {
      return <X className="w-5 h-5" />;
    }

    return null;
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-xl sm:text-2xl leading-relaxed">
          {question.prompt}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {question.options.map((option, index) => (
          <Button
            key={index}
            onClick={() => onAnswer(index)}
            disabled={isLocked}
            variant={getButtonVariant(index)}
            className="w-full justify-start text-left h-auto py-4 px-6 text-base gap-3"
          >
            <span className="flex-1">{option}</span>
            {getButtonIcon(index)}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
