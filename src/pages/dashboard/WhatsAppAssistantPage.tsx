import { useVendor, useWhatsAppSession, useCreateWhatsAppSession } from "@/features/vendors/hooks";
import { botCommands } from "@/data/mvp";
import { MetricCard, PageHeader } from "@/components";

const supportedCommands = [
  "ADD PRODUCT",
  "LIST PRODUCTS",
  "EDIT PRODUCT",
  "DELETE PRODUCT",
  "ACTIVATE PRODUCT",
  "DEACTIVATE PRODUCT",
  "VIEW STORE LINK",
  "VIEW STATS",
];

export default function WhatsAppAssistantPage() {
  const { data: vendor } = useVendor();
  const { data: session } = useWhatsAppSession();
  const createSession = useCreateWhatsAppSession();

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <section className="panel space-y-4">
        <PageHeader
          kicker="WhatsApp assistant"
          title="Let the bot handle the common vendor commands."
          copy="The assistant can add products, list products, edit and delete them, toggle status, and return store stats."
        />
        <div className="grid gap-3 md:grid-cols-2">
          <MetricCard label="Connected WhatsApp Number" value={vendor?.whatsapp_number ?? "Not set"} detail="The WhatsApp line linked to the bot." />
          <MetricCard label="Bot Status" value={session?.is_connected ? "Online" : "Pending"} detail={session?.session_key ? "Session created on the backend." : "No active session yet."} />
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="primary-button" onClick={() => createSession.mutate()}>
            {createSession.isPending ? "Starting..." : "Create Session"}
          </button>
        </div>
        <div className="space-y-3">
          {botCommands.map((command) => (
            <div key={command.command} className="rounded-[22px] border border-black/5 bg-white/80 px-4 py-3">
              <div className="text-xs uppercase tracking-[0.24em] text-black/45">{command.command}</div>
              <div className="mt-1 text-sm font-semibold">{command.title}</div>
              <div className="mt-1 text-sm text-black/60">{command.description}</div>
            </div>
          ))}
        </div>
      </section>

      <aside className="panel space-y-3">
        <p className="section-kicker">Session status</p>
        {session?.qr_code ? <div className="rounded-[20px] border border-black/5 bg-white/80 px-4 py-3 text-sm">QR code synced from backend.</div> : null}
        {session?.is_connected ? (
          <div className="rounded-[20px] border border-black/5 bg-white/80 px-4 py-3 text-sm">Session is connected and ready to receive commands.</div>
        ) : (
          <div className="rounded-[20px] border border-black/5 bg-white/80 px-4 py-3 text-sm">No active session yet. Create one to link the bot.</div>
        )}
        {supportedCommands.map((item) => (
          <div key={item} className="rounded-[20px] border border-black/5 bg-white/80 px-4 py-3 text-sm">
            {item}
          </div>
        ))}
      </aside>
    </div>
  );
}
