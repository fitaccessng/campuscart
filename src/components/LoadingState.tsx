type LoadingStateProps = {
  message?: string;
};

export default function LoadingState({ message = "Loading..." }: LoadingStateProps) {
  return (
    <div className="panel space-y-3">
      <div className="h-4 w-24 animate-pulse rounded-full bg-black/10" />
      <div className="h-8 w-2/3 animate-pulse rounded-2xl bg-black/10" />
      <div className="h-4 w-full animate-pulse rounded-full bg-black/10" />
      <div className="text-sm text-black/55">{message}</div>
    </div>
  );
}
