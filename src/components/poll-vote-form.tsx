'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { submitVote } from '@/lib/actions';
import type { Poll } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import Image from 'next/image';
import { Loader2 } from 'lucide-react';

const VoteSchema = z.object({
  optionId: z.string().min(1, 'Please select an option to vote.'),
});

interface PollVoteFormProps {
  poll: Poll;
  onVoteSuccess: () => void;
}

export default function PollVoteForm({ poll, onVoteSuccess }: PollVoteFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof VoteSchema>>({
    resolver: zodResolver(VoteSchema),
    defaultValues: {
      optionId: '',
    },
  });

  async function onSubmit(data: z.infer<typeof VoteSchema>) {
    setIsLoading(true);
    const result = await submitVote(poll.id, data.optionId);
    setIsLoading(false);

    if (result.success) {
      toast({
        title: 'Success!',
        description: 'Your vote has been cast.',
      });
      onVoteSuccess();
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.message,
      });
      // If error is 'already voted', still show results.
      if (result.message.includes('already voted')) {
        onVoteSuccess();
      }
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="optionId"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-2"
                >
                  {poll.options.map((option) => (
                    <FormItem key={option.id}>
                      <Label
                        className="flex items-center gap-4 p-4 rounded-lg border has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-colors cursor-pointer"
                      >
                        <FormControl>
                          <RadioGroupItem value={option.id} />
                        </FormControl>
                        {option.imageUrl && (
                          <div className="relative w-16 h-12 rounded-md overflow-hidden">
                            <Image
                              src={option.imageUrl}
                              alt={option.text}
                              fill
                              sizes="64px"
                              className="object-cover"
                              data-ai-hint={`${option.text} logo`}
                            />
                          </div>
                        )}
                        <span className="font-medium flex-1">{option.text}</span>
                      </Label>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Cast Your Vote
        </Button>
      </form>
    </Form>
  );
}
