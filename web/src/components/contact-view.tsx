"use client";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function ContactView() {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Get in touch</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">Let&apos;s talk.</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Book a test drive, ask a question, or just say hello. We reply within an hour.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4">
          {[
            ["Showroom", "1200 Electric Ave, Palo Alto, CA"],
            ["Call us", "+1 (213) 857-7518"],
            ["Email", "concierge@teslaelevate.com"],
          ].map(([k, v]) => (
            <Card key={k} className="gap-2 py-5">
              <CardContent>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{k}</p>
                <p className="mt-1 font-medium">{v}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Book a test drive</CardTitle></CardHeader>
          <CardContent>
            {sent ? (
              <div className="rounded-lg border border-emerald-600/30 bg-emerald-600/5 p-6 text-sm">
                <p className="font-medium">Message sent.</p>
                <p className="mt-1 text-muted-foreground">Our concierge team replies within an hour.</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => setSent(false)}>Send another</Button>
              </div>
            ) : (
              <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <div><Label htmlFor="cname">Name</Label><Input id="cname" required className="mt-1.5" placeholder="Your name" /></div>
                <div><Label htmlFor="cemail">Email</Label><Input id="cemail" type="email" required className="mt-1.5" placeholder="you@email.com" /></div>
                <div className="sm:col-span-2">
                  <Label htmlFor="ctopic">Topic</Label>
                  <Select id="ctopic" className="mt-1.5">
                    <option>Test drive</option>
                    <option>Inventory question</option>
                    <option>Financing</option>
                    <option>Other</option>
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="cmsg">Message</Label>
                  <Textarea id="cmsg" required className="mt-1.5" placeholder="How can we help?" />
                </div>
                <div className="sm:col-span-2"><Button type="submit" className="w-full">Send message</Button></div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
