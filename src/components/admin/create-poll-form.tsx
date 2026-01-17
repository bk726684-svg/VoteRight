'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { createPollAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, PlusCircle, Trash2 } from 'lucide-react';
import { useState } from 'react';

const CreatePollSchema = z.object({
  question: z.string().min(5, 'Question must be at least 5 characters long.'),
  options: z.array(z.object({
    text: z.string().min(1, 'Option text cannot be empty.'),
    imageUrl: z.string().url('Must be a valid URL.').optional().or(z.literal('')),
  })).min(2, 'Must have at least two options.'),
});

export default function CreatePollForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof CreatePollSchema>>({
    resolver: zodResolver(CreatePollSchema),
    defaultValues: {
      question: '',
      options: [{ text: '', imageUrl: '' }, { text: '', imageUrl: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'options',
  });

  async function onSubmit(values: z.infer<typeof CreatePollSchema>) {
    setIsLoading(true);
    const result = await createPollAction(values);
    setIsLoading(false);

    if (result.success) {
      toast({ title: 'Poll Created!', description: 'Your new poll is now live.' });
      router.push('/admin');
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.message || 'Something went wrong.',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="question"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Poll Question</FormLabel>
              <FormControl>
                <Input placeholder="e.g., What's your favorite season?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          <Label>Options</Label>
          <div className="space-y-4 mt-2">
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-2 items-start p-4 border rounded-lg">
                <div className="grid gap-2 flex-1">
                    <FormField
                    control={form.control}
                    name={`options.${index}.text`}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-xs text-muted-foreground">Option {index + 1} Text</FormLabel>
                            <FormControl>
                                <Input placeholder={`Option ${index + 1}`} {...field} />
                            </FormControl>
                             <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name={`options.${index}.imageUrl`}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-xs text-muted-foreground">Image URL (Optional)</FormLabel>
                            <FormControl>
                                <Input placeholder="https://example.com/image.png" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(index)}
                  disabled={fields.length <= 2}
                  className="mt-6 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Remove option</span>
                </Button>
              </div>
            ))}
             <FormMessage>{form.formState.errors.options?.root?.message}</FormMessage>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => append({ text: '', imageUrl: '' })}
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Option
          </Button>
        </div>
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Create Poll
        </Button>
      </form>
    </Form>
  );
}
