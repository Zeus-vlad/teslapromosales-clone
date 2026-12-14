"use client";
import * as React from "react";

const ICONS = {
  map: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-5 w-5"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>,
  phone: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-5 w-5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
  mail: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-5 w-5"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>,
};

const CONTACTS = [
  { icon: "map", label: "Showroom", value: "1200 Electric Ave, Palo Alto, CA" },
  { icon: "phone", label: "Call us", value: "+1 (213) 857-7518" },
  { icon: "mail", label: "Email", value: "concierge@teslaelevate.com" },
];

export function ContactView() {
  const [sent, setSent] = React.useState(false);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 max-w-3xl animate-fade-up">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--tesla-red)]">Get in touch</div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">Let&apos;s talk.</h1>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">Book a test drive, ask a question, or just say hello. Our concierge team responds within 24 hours.</p>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          {/* Contact info */}
          <div className="min-w-0 space-y-6">
            {CONTACTS.map((c) => (
              <div key={c.label} className="flex items-start gap-4 rounded-2xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-6 transition hover:border-black/20">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[color:var(--tesla-red)]/10 text-[color:var(--tesla-red)]">
                  {ICONS[c.icon as keyof typeof ICONS]}
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                  <div className="mt-1 break-words font-semibold">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="min-w-0 rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-6 sm:p-8">
            {sent ? (
              <div className="py-16 text-center">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-[color:var(--tesla-red)]/10 text-[color:var(--tesla-red)]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-6 w-6"><path d="M20 6 9 17l-5-5" /></svg>
                </div>
                <h3 className="text-xl font-semibold">Message sent</h3>
                <p className="mt-2 text-sm text-muted-foreground">Our concierge team will respond within 24 hours.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-sm text-muted-foreground hover:text-foreground">Send another</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                    <input required type="text" placeholder="Your name" className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--tesla-red)]" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                    <input required type="email" placeholder="you@email.com" className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--tesla-red)]" />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Subject</label>
                  <input type="text" placeholder="What&apos;s on your mind?" className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--tesla-red)]" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Message</label>
                  <textarea required rows={5} placeholder="Tell us how we can help…" className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--tesla-red)] resize-none" />
                </div>
                <button type="submit" className="btn-primary-red w-full disabled:opacity-60">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
