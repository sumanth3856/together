import { Spinner } from './Spinner';
import { Skeleton } from './Skeleton';

export function LoadingScreen({ label = 'Loading Being Us', title = 'Being Us' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-on-background"
    >
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-[24px] text-primary fill-1" aria-hidden="true">play_circle</span>
        <span className="text-xl font-semibold tracking-tight">{title}</span>
      </div>
      <Spinner size="text-3xl" label={label} />
      <p className="text-xs font-medium text-on-surface-muted">{label}</p>
      <div className="flex w-full max-w-sm flex-col gap-3">
        <Skeleton className="h-3 w-full rounded-md" />
        <Skeleton className="h-3 w-3/4 rounded-md" />
        <Skeleton className="h-3 w-1/2 rounded-md" />
      </div>
    </div>
  );
}
