type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
};

export default function MetricCard({ label, value, detail }: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className="text-xs uppercase tracking-[0.24em] text-black/45">{label}</div>
      <div className="mt-2 text-3xl font-semibold">{value}</div>
      <div className="mt-1 text-sm leading-6 text-black/60">{detail}</div>
    </div>
  );
}
