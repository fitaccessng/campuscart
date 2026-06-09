type ErrorStateProps = {
  title?: string;
  message: string;
  retry?: () => void;
};

export default function ErrorState({ title = "Something went wrong", message, retry }: ErrorStateProps) {
  return (
    <div className="panel space-y-4 border-red-200 bg-red-50/80">
      <div className="text-sm font-semibold uppercase tracking-[0.24em] text-red-700">{title}</div>
      <p className="text-sm leading-7 text-red-900/80">{message}</p>
      {retry ? (
        <button type="button" className="primary-button" onClick={retry}>
          Retry
        </button>
      ) : null}
    </div>
  );
}
