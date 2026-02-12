import { useGetUserAttempts } from '../../hooks/useQueries';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { History, LogIn, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HistorySection() {
  const { identity, login } = useInternetIdentity();
  const { data: attempts, isLoading, error } = useGetUserAttempts();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return (
      <div className="max-w-3xl mx-auto animate-fade-in">
        <Card className="shadow-soft">
          <CardContent className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto">
              <LogIn className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Sign In to View History</h3>
              <p className="text-muted-foreground mb-4">
                Track your quiz attempts and see your progress over time.
              </p>
              <Button onClick={login} className="gap-2">
                <LogIn className="w-4 h-4" />
                Sign In
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const sortedAttempts = attempts
    ? [...attempts].sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    : [];

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <History className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">My Quiz History</CardTitle>
              <CardDescription>Your past quiz attempts</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-6 w-16" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>Failed to load your history.</p>
            </div>
          ) : sortedAttempts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No quiz attempts yet. Play your first quiz to get started!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedAttempts.map((attempt, index) => {
                const date = new Date(Number(attempt.timestamp) / 1_000_000);
                const dateStr = date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });
                const timeStr = date.toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{dateStr}</p>
                        <p className="text-sm text-muted-foreground">{timeStr}</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="font-mono text-base px-3 py-1">
                      Score: {Number(attempt.score)}
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
