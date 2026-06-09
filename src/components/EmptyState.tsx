import { Link } from "react-router-dom";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: { label: string; to: string };
};

export default function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="panel space-y-4 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-black/5 text-xl">∅</div>
      <div>
        <div className="text-lg font-semibold text-[#102018]">{title}</div>
        <p className="mt-2 text-sm leading-7 text-black/60">{description}</p>
      </div>
      {action ? (
        <Link to={action.to} className="secondary-button">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
