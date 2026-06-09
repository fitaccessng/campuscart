import type { ReactNode } from "react";

type PageHeaderProps = {
  kicker: string;
  title: string;
  copy: string;
  actions?: ReactNode;
};

export default function PageHeader({ kicker, title, copy, actions }: PageHeaderProps) {
  return (
    <section className="panel space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <p className="section-kicker">{kicker}</p>
          <h1 className="section-title">{title}</h1>
          <p className="section-copy">{copy}</p>
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  );
}
