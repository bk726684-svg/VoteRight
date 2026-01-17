import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 font-headline">Analytics</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="text-yellow-400" />
            Coming Soon
          </CardTitle>
          <CardDescription>This feature is currently under development.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            A comprehensive analytics dashboard is under construction. You'll soon be able to see overall trends, user engagement metrics, and more powerful insights into your polls.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
