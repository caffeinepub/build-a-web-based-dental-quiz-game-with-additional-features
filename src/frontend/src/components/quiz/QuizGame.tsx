import { useState, useEffect } from 'react';
import { useGetQuestions, useRecordAttempt } from '../../hooks/useQueries';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import LandingScreen from './LandingScreen';
import QuestionCard from './QuestionCard';
import ResultsScreen from './ResultsScreen';
import TimerBar from './TimerBar';
import type { Question } from '../../backend';

type QuizState = 'landing' | 'playing' | 'results';

type UserAnswer = {
  questionIndex: number;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
};

export default function QuizGame() {
  const { data: questions, isLoading, error } = useGetQuestions();
  const recordAttempt = useRecordAttempt();
  const { identity } = useInternetIdentity();

  const [quizState, setQuizState] = useState<QuizState>('landing');
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [timerDuration, setTimerDuration] = useState(20);
  const [answerLocked, setAnswerLocked] = useState(false);

  const startQuiz = (duration: number) => {
    if (!questions || questions.length === 0) return;
    
    // Shuffle questions
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
    setTimerDuration(duration);
    setAnswerLocked(false);
    setQuizState('playing');
  };

  const handleAnswer = (selectedIndex: number) => {
    if (answerLocked) return;

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const isCorrect = Number(currentQuestion.correctAnswerIndex) === selectedIndex;

    if (isCorrect) {
      setScore(score + 1);
    }

    setUserAnswers([
      ...userAnswers,
      {
        questionIndex: currentQuestionIndex,
        selectedIndex,
        correctIndex: Number(currentQuestion.correctAnswerIndex),
        isCorrect,
      },
    ]);

    setAnswerLocked(true);

    // Move to next question after a short delay
    setTimeout(() => {
      if (currentQuestionIndex < shuffledQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setAnswerLocked(false);
      } else {
        finishQuiz(isCorrect ? score + 1 : score);
      }
    }, 1500);
  };

  const handleTimeUp = () => {
    if (answerLocked) return;

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    setUserAnswers([
      ...userAnswers,
      {
        questionIndex: currentQuestionIndex,
        selectedIndex: null,
        correctIndex: Number(currentQuestion.correctAnswerIndex),
        isCorrect: false,
      },
    ]);

    setAnswerLocked(true);

    setTimeout(() => {
      if (currentQuestionIndex < shuffledQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setAnswerLocked(false);
      } else {
        finishQuiz(score);
      }
    }, 1500);
  };

  const finishQuiz = async (finalScore: number) => {
    setQuizState('results');

    // Save attempt if authenticated
    if (identity) {
      try {
        await recordAttempt.mutateAsync(finalScore);
      } catch (error) {
        console.error('Failed to record attempt:', error);
      }
    }
  };

  const restartQuiz = () => {
    setQuizState('landing');
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-muted-foreground">Loading quiz questions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive mb-4">Failed to load quiz questions.</p>
        <p className="text-sm text-muted-foreground">Please try again later.</p>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No quiz questions available yet.</p>
        <p className="text-sm text-muted-foreground mt-2">Check back soon!</p>
      </div>
    );
  }

  if (quizState === 'landing') {
    return <LandingScreen onStart={startQuiz} />;
  }

  if (quizState === 'results') {
    return (
      <ResultsScreen
        score={score}
        total={shuffledQuestions.length}
        userAnswers={userAnswers}
        questions={shuffledQuestions}
        onRestart={restartQuiz}
      />
    );
  }

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const currentAnswer = userAnswers.find((a) => a.questionIndex === currentQuestionIndex);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Question {currentQuestionIndex + 1} of {shuffledQuestions.length}
        </span>
        <span>Score: {score}</span>
      </div>

      <TimerBar
        key={currentQuestionIndex}
        duration={timerDuration}
        onTimeUp={handleTimeUp}
        isPaused={answerLocked}
      />

      <QuestionCard
        question={currentQuestion}
        onAnswer={handleAnswer}
        selectedIndex={currentAnswer?.selectedIndex ?? null}
        isLocked={answerLocked}
        showFeedback={answerLocked}
      />
    </div>
  );
}
