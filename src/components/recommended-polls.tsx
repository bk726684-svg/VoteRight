'use client';

import { useState, useEffect } from 'react';
import { getPollRecommendations } from '@/lib/actions';
import type { Poll } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb, ThumbsUp } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function RecommendedPolls({ currentPoll }: { currentPoll: Poll }) {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      const result = await getPollRecommendations(currentPoll);
      if (result.success) {
        setRecommendations(result.recommendations);
      }
      setLoading(false);
    }
    fetchRecommendations();
  }, [currentPoll]);

  if (loading) {
    return (
      <div className="mt-12 pt-8 border-t">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Lightbulb /> AI Recommendations</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }
  
  if (recommendations.length === 0) {
    return null; // Don't show the section if there are no recommendations
  }

  return (
    <div className="mt-12 pt-8 border-t">
      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Lightbulb className="text-yellow-400" /> You might also like...</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {recommendations.map((rec, index) => (
          <Card key={index} className="bg-background/70 hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center gap-4">
              <ThumbsUp className="h-6 w-6 text-primary shrink-0"/>
              <p className="font-medium text-sm">{rec}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
