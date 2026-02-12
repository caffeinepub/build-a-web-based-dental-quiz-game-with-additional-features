import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Clock } from 'lucide-react';

interface TimerBarProps {
  duration: number;
  onTimeUp: () => void;
  isPaused: boolean;
}

export default function TimerBar({ duration, onTimeUp, isPaused }: TimerBarProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (isPaused) return;

    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 0.1));
    }, 100);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp, isPaused]);

  const percentage = (timeLeft / duration) * 100;
  const isLow = percentage < 30;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Time Remaining</span>
        </div>
        <span className={`font-mono font-bold ${isLow ? 'text-destructive' : 'text-foreground'}`}>
          {Math.ceil(timeLeft)}s
        </span>
      </div>
      <Progress
        value={percentage}
        className={`h-2 ${isLow ? '[&>div]:bg-destructive' : ''}`}
      />
    </div>
  );
}
