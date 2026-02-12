import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X, AlertCircle } from 'lucide-react';
import type { Question } from '../../backend';

interface UserAnswer {
  questionIndex: number;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
}

interface ReviewAnswersProps {
  userAnswers: UserAnswer[];
  questions: Question[];
}

export default function ReviewAnswers({ userAnswers, questions }: ReviewAnswersProps) {
  return (
    <div className="space-y-4">
      {userAnswers.map((answer, idx) => {
        const question = questions[answer.questionIndex];
        
        return (
          <Card key={idx} className="shadow-soft">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <CardTitle className="text-lg leading-relaxed flex-1">
                  {idx + 1}. {question.prompt}
                </CardTitle>
                <Badge variant={answer.isCorrect ? 'default' : 'destructive'} className="flex-shrink-0">
                  {answer.isCorrect ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <X className="w-4 h-4" />
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {question.options.map((option, optionIdx) => {
                const isCorrect = optionIdx === answer.correctIndex;
                const isSelected = optionIdx === answer.selectedIndex;
                const isWrong = isSelected && !isCorrect;

                return (
                  <div
                    key={optionIdx}
                    className={`p-3 rounded-lg border-2 ${
                      isCorrect
                        ? 'border-primary bg-primary/5'
                        : isWrong
                        ? 'border-destructive bg-destructive/5'
                        : 'border-border bg-muted/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isCorrect && <Check className="w-5 h-5 text-primary flex-shrink-0" />}
                      {isWrong && <X className="w-5 h-5 text-destructive flex-shrink-0" />}
                      <span className={isCorrect || isWrong ? 'font-medium' : ''}>
                        {option}
                      </span>
                    </div>
                  </div>
                );
              })}

              {answer.selectedIndex === null && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                  <AlertCircle className="w-4 h-4" />
                  <span>Time ran out - no answer selected</span>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
