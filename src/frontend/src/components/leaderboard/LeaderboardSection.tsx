import { useGetLeaderboard, useGetUserProfile } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy, Medal, Award } from 'lucide-react';
import type { Principal } from '@dfinity/principal';

function LeaderboardRow({ principal, score, rank }: { principal: Principal; score: bigint; rank: number }) {
  const { data: profile, isLoading } = useGetUserProfile(principal);

  const getRankIcon = () => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />;
    return <span className="text-muted-foreground font-medium">#{rank}</span>;
  };

  return (
    <TableRow>
      <TableCell className="font-medium">
        <div className="flex items-center gap-2">
          {getRankIcon()}
        </div>
      </TableCell>
      <TableCell>
        {isLoading ? (
          <Skeleton className="h-4 w-32" />
        ) : (
          <span className="font-medium">{profile?.name || 'Anonymous'}</span>
        )}
      </TableCell>
      <TableCell className="text-right">
        <Badge variant="secondary" className="font-mono">
          {Number(score)}
        </Badge>
      </TableCell>
    </TableRow>
  );
}

export default function LeaderboardSection() {
  const { data: leaderboard, isLoading, error } = useGetLeaderboard();

  // Sort by score descending and take top 10
  const sortedLeaderboard = leaderboard
    ? [...leaderboard]
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 10)
    : [];

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">Leaderboard</CardTitle>
              <CardDescription>Top performers in the Dental Quiz</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-4 flex-1" />
                  <Skeleton className="h-6 w-16" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>Failed to load leaderboard.</p>
            </div>
          ) : sortedLeaderboard.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No scores yet. Be the first to play!</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Rank</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead className="text-right">Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedLeaderboard.map(([principal, score], index) => (
                  <LeaderboardRow
                    key={principal.toString()}
                    principal={principal}
                    score={score}
                    rank={index + 1}
                  />
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
