'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getMarketAlert } from '@/app/dashboard/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { AlertTriangle, Bot, Gauge, Loader2 } from 'lucide-react';
import { Progress } from '../ui/progress';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        'Generate Alert'
      )}
    </Button>
  );
}

export default function AlertGenerator() {
  const initialState = { message: null, data: null };
  const [state, dispatch] = useFormState(getMarketAlert, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message === 'success') {
      formRef.current?.reset();
    }
    if (
      state.message &&
      state.message !== 'success' &&
      state.message !== 'init'
    ) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <form ref={formRef} action={dispatch} className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            name="query"
            placeholder="e.g., 'new cancer drug approvals'"
            className="flex-grow"
          />
          <SubmitButton />
        </div>
        {state.issues && (
          <p className="text-sm font-medium text-destructive">{state.issues[0]}</p>
        )}
      </form>

      {state.data && (
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="text-2xl">
                  Real-Time Market Alert
                </CardTitle>
                <CardDescription>
                  AI-generated insight based on your query.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg leading-relaxed">{state.data.alert}</p>
            <div className="space-y-4">
              <ScoreDisplay
                label="Impact"
                score={state.data.impactScore}
                color="hsl(var(--primary))"
              />
              <ScoreDisplay
                label="Novelty"
                score={state.data.noveltyScore}
                color="hsl(var(--accent-foreground))"
              />
              <ScoreDisplay
                label="Relevance"
                score={state.data.relevanceScore}
                color="hsl(var(--secondary-foreground))"
              />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ScoreDisplay({
  label,
  score,
  color,
}: {
  label: string;
  score: number;
  color: string;
}) {
  const percentage = score * 100;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="font-semibold text-muted-foreground">{label}</span>
        <span className="font-bold text-foreground">{percentage.toFixed(0)}%</span>
      </div>
      <Progress value={percentage} className="h-2" style={{'--progress-indicator-color': color} as React.CSSProperties} />
    </div>
  );
}

// Small style override for Progress to accept a color
// This can be done by modifying the progress component, but for simplicity here.
const originalProgress = Progress;
// @ts-ignore
Progress = (props) => (
  <originalProgress.Root {...props} >
    {/* @ts-ignore */}
    <originalProgress.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (props.value || 0)}%)`, backgroundColor: props.style?.['--progress-indicator-color'] }}
    />
  </originalProgress.Root>
)
