"use client";
import * as React from "react";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VEHICLES, INVENTORY, asset } from "@/lib/data";

type Tab = "overview" | "reservations" | "investments" | "vehicles" | "test_drives" | "messages";

const TABS: [Tab, string][] = [
  ["overview", "Overview"],
  ["reservations", "Reservations"],
  ["investments", "Investments"],
  ["vehicles", "Vehicles"],
  ["test_drives", "Test Drives"],
  ["messages", "Messages"],
];

const RES_STATUSES = [
  "Reservation Received", "Under Review", "Payment Instructions Sent",
  "Payment Pending", "Payment Confirmed", "Processing",
  "Ready for Delivery", "Delivered",
];

const RES_STATUS_COLORS: Record<string, string> = {
  "Reservation Received": "bg-blue-50 text-blue-700",
  "Under Review": "bg-amber-50 text-amber-700",
  "Payment Instructions Sent": "bg-purple-50 text-purple-700",
  "Payment Pending": "bg-amber-50 text-amber-700",
  "Payment Confirmed": "bg-emerald-50 text-emerald-700",
  "Processing": "bg-blue-50 text-blue-700",
  "Ready for Delivery": "bg-emerald-50 text-emerald-700",
  "Delivered": "bg-foreground text-background",
};

// Demo data
const DEMO_RESERVATIONS = [
  { id: "TES-1001", vehicle: "Model 3", customer: "Marcus Chen", email: "marcus@email.com", status: "Payment Confirmed", total: 37500, deposit: 250, created: "2026-12-01T10:00:00Z" },
  { id: "TES-1002", vehicle: "Model Y", customer: "Sofia Alvarez", email: "sofia@email.com", status: "Under Review", total: 45000, deposit: 250, created: "2026-12-03T14:30:00Z" },
  { id: "TES-1003", vehicle: "Cybertruck", customer: "James Whitfield", email: "james@email.com", status: "Reservation Received", total: 68900, deposit: 250, created: "2026-12-05T09:15:00Z" },
  { id: "TES-1004", vehicle: "Model Y L Premium", customer: "Elena Rodriguez", email: "elena@email.com", status: "Ready for Delivery", total: 59899, deposit: 250, created: "2026-11-28T16:45:00Z" },
  { id: "TES-1005", vehicle: "Model 3", customer: "David Park", email: "david@email.com", status: "Delivered", total: 35000, deposit: 250, created: "2026-11-15T11:20:00Z" },
];

const DEMO_ORDERS = [
  { id: "INV-001", vehicle: "Model 3", shares: 10, price: 35000, status: "confirmed", placed: "2026-12-01T10:00:00Z", confirmed: "2026-12-02T14:00:00Z" },
  { id: "INV-002", vehicle: "Model Y", shares: 5, price: 45000, status: "confirmed", placed: "2026-12-03T09:00:00Z", confirmed: "2026-12-04T11:00:00Z" },
  { id: "INV-003", vehicle: "Cybertruck", shares: 20, price: 68900, status: "cancelled", placed: "2026-12-05T15:00:00Z", confirmed: "" },
];

const DEMO_MESSAGES = [
  { id: "MSG-001", from: "marcus@email.com", subject: "Delivery timeline", body: "Hi, when can I expect delivery for TES-1001?", date: "2026-12-10T08:00:00Z", read: false },
  { id: "MSG-002", from: "sofia@email.com", subject: "Test drive", body: "I'd like to schedule a test drive for the Model Y.", date: "2026-12-09T16:00:00Z", read: true },
  { id: "MSG-003", from: "james@email.com", subject: "Tow hitch", body: "Does the Cybertruck come with the tow hitch?", date: "2026-12-08T12:00:00Z", read: true },
];

const DEMO_TEST_DRIVES = [
  { id: "TD-001", vehicle: "Model Y", customer: "Sofia Alvarez", date: "2026-12-15T10:00:00Z", status: "scheduled" },
  { id: "TD-002", vehicle: "Model 3", customer: "David Park", date: "2026-12-12T14:00:00Z", status: "completed" },
];

export function AdminView() {
  const [tab, setTab] = React.useState<Tab>("overview");
  const [session, setSession] = React.useState<{ email: string; name: string; role: string } | null>(null);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    const raw = localStorage.getItem("tde-session");
    if (raw) {
      setSession(JSON.parse(raw));
    } else {
      // Demo: auto-create admin session
      const demo = { email: "admin@teslaelevate.com", name: "Admin", role: "admin" };
      localStorage.setItem("tde-session", JSON.stringify(demo));
      setSession(demo);
    }
  }, []);

  // Not signed in → show forbidden/login prompt
  if (!session) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <div className="grid min-h-[70vh] place-items-center px-6">
          <div className="max-w-md rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-10 text-center">
            <div className="text-2xl font-semibold">Forbidden</div>
            <p className="mt-3 text-sm text-muted-foreground">You need to be signed in to access the admin console.</p>
            <a href="/auth" className="btn-ghost-light mt-6 inline-flex">Sign in</a>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const signOut = () => {
    localStorage.removeItem("tde-session");
    setSession(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="pt-28 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--tesla-red)]">Admin Console</div>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">{session.email}</span>
              <button onClick={signOut} className="btn-ghost-light">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 inline h-4 w-4"><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /></svg>
                Sign out
              </button>
            </div>
          </div>

          {/* Tab bar */}
          <div className="mb-8 flex flex-wrap gap-2 border-b border-black/10 pb-4">
            {TABS.map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${tab === key ? "bg-[color:var(--tesla-red)] text-white" : "text-muted-foreground hover:bg-black/[0.03] hover:text-foreground"}`}>
                {label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {tab === "overview" && <OverviewTab />}
          {tab === "reservations" && <ReservationsTab search={search} setSearch={setSearch} />}
          {tab === "investments" && <InvestmentsTab />}
          {tab === "vehicles" && <VehiclesTab />}
          {tab === "test_drives" && <TestDrivesTab />}
          {tab === "messages" && <MessagesTab />}
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}

function OverviewTab() {
  const stats = [
    { label: "Total Reservations", value: DEMO_RESERVATIONS.length },
    { label: "Pending Delivery", value: DEMO_RESERVATIONS.filter(r => r.status === "Ready for Delivery").length },
    { label: "Investment Orders", value: DEMO_ORDERS.length },
    { label: "Messages", value: DEMO_MESSAGES.filter(m => !m.read).length },
  ];

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              {s.label}
            </div>
            <div className="mt-2 text-2xl font-semibold tabular-nums">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-6 md:p-8">
          <div className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Recent Reservations</div>
          <div className="space-y-3">
            {DEMO_RESERVATIONS.slice(0, 5).map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl border border-black/5 p-3">
                <div>
                  <div className="font-mono text-xs font-semibold tracking-wider">{r.id}</div>
                  <div className="text-xs text-muted-foreground">{r.vehicle} · {r.customer}</div>
                </div>
                <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${RES_STATUS_COLORS[r.status] ?? "bg-gray-50 text-gray-700"}`}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-6 md:p-8">
          <div className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Recent Messages</div>
          <div className="space-y-3">
            {DEMO_MESSAGES.map((m) => (
              <div key={m.id} className="rounded-xl border border-black/5 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{m.subject}</span>
                  {!m.read && <span className="h-2 w-2 rounded-full bg-[color:var(--tesla-red)]" />}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{m.from}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReservationsTab({ search, setSearch }: { search: string; setSearch: (s: string) => void }) {
  const list = DEMO_RESERVATIONS.filter(r =>
    r.id.toLowerCase().includes(search.toLowerCase()) ||
    r.customer.toLowerCase().includes(search.toLowerCase()) ||
    r.vehicle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {list.length} reservations
        </div>
        <input type="text" placeholder="Search by ID, name, or vehicle…" value={search} onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs outline-none focus:border-black/30" />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-black/10">
              {["ID", "Vehicle", "Customer", "Status", "Total", "Created"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs uppercase tracking-widest text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.id} className="border-t border-black/5 cursor-pointer transition hover:bg-black/[0.03]">
                <td className="px-4 py-3 font-mono text-xs text-[color:var(--tesla-red)]">{r.id}</td>
                <td className="px-4 py-3 font-medium">{r.vehicle}</td>
                <td className="px-4 py-3">{r.customer}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${RES_STATUS_COLORS[r.status] ?? "bg-gray-50 text-gray-700"}`}>
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 tabular-nums">${r.total.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(r.created).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InvestmentsTab() {
  return (
    <div className="space-y-6">
      <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {DEMO_ORDERS.length} investment orders
      </div>
      <div className="space-y-3">
        {DEMO_ORDERS.map((o) => (
          <div key={o.id} className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider">{o.id}</div>
              <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${o.status === "confirmed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                {o.status}
              </span>
            </div>
            <div className="mt-1 text-sm font-medium">{o.vehicle}</div>
            <div className="text-xs text-muted-foreground break-all">
              Placed {new Date(o.placed).toLocaleDateString()} · {o.confirmed ? `Confirmed ${new Date(o.confirmed).toLocaleDateString()}` : "Pending"}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Est. shares</div>
                <div className="font-semibold tabular-nums">{o.shares}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Price</div>
                <div className="font-semibold tabular-nums">${o.price.toLocaleString()}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VehiclesTab() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {INVENTORY.length} inventory units
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
          Add Vehicle
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {INVENTORY.map((unit) => {
          const vehicle = VEHICLES.find((v) => v.slug === unit.vehicle);
          return (
            <div key={unit.sku} className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <div className="aspect-[16/9] w-full bg-black/[0.04]">
                {vehicle && <Image src={asset(vehicle.image)} alt={vehicle.name} width={400} height={225} className="h-full w-full object-cover" />}
              </div>
              <div className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold">{vehicle?.name ?? unit.vehicle}</div>
                    <div className="text-xs text-muted-foreground">{unit.color}</div>
                  </div>
                  <div className="text-sm font-semibold tabular-nums">${unit.price.toLocaleString()}</div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className={`rounded-full px-3 py-1 font-medium ${unit.availability === "In stock" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                    {unit.availability}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{unit.sku}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button className="inline-flex items-center gap-1 rounded-lg border border-black/15 px-3 py-1.5 text-xs font-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /></svg>
                    Edit
                  </button>
                  <button className="rounded-lg border border-black/15 p-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
                  </button>
                  <button className="rounded-lg border border-black/15 p-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><rect width="18" height="18" x="3" y="3" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
                  </button>
                  <button className="ml-auto rounded-lg border border-black/15 p-1.5 text-red-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TestDrivesTab() {
  return (
    <div className="space-y-6">
      <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {DEMO_TEST_DRIVES.length} test drives
      </div>
      <div className="space-y-3">
        {DEMO_TEST_DRIVES.map((td) => (
          <div key={td.id} className="rounded-2xl border border-black/10 bg-white p-5">
            <div className="flex justify-between">
              <div className="font-semibold">{td.customer}</div>
              <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${td.status === "completed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                {td.status}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">{td.vehicle} · {new Date(td.date).toLocaleDateString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MessagesTab() {
  const [selected, setSelected] = React.useState<string | null>(null);
  const msg = DEMO_MESSAGES.find(m => m.id === selected);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Message list */}
      <div>
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {DEMO_MESSAGES.length} messages
        </div>
        <div className="space-y-3">
          {DEMO_MESSAGES.map((m) => (
            <button key={m.id} onClick={() => setSelected(m.id)}
              className={`w-full rounded-2xl border p-5 text-left transition ${selected === m.id ? "border-[color:var(--tesla-red)] bg-[color:var(--tesla-red)]/5" : "border-black/10 bg-white hover:border-black/20"}`}>
              <div className="flex justify-between">
                <span className="font-semibold">{m.subject}</span>
                {!m.read && <span className="h-2 w-2 shrink-0 rounded-full bg-[color:var(--tesla-red)]" />}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{m.from}</div>
              <div className="mt-1 text-xs text-muted-foreground">{new Date(m.date).toLocaleDateString()}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Message detail */}
      <div>
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Message</div>
        {msg ? (
          <div className="rounded-2xl border border-black/10 bg-white p-5">
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Details</div>
            <div className="whitespace-pre-wrap text-sm">{msg.body}</div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-xs text-muted-foreground">From: {msg.from}</span>
              <span className="text-xs text-muted-foreground">·</span>
              <span className="text-xs text-muted-foreground">{new Date(msg.date).toLocaleString()}</span>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-muted-foreground">Select a message to read.</div>
        )}
      </div>
    </div>
  );
}
