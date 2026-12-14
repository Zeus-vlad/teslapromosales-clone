"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

type TabsCtx = { value: string; setValue: (v: string) => void };
const Ctx = React.createContext<TabsCtx | null>(null);
const useTabs = () => {
  const c = React.useContext(Ctx);
  if (!c) throw new Error("Tabs required");
  return c;
};

function Tabs({ defaultValue, value, onValueChange, className, children }: {
  defaultValue?: string; value?: string; onValueChange?: (v: string) => void;
  className?: string; children: React.ReactNode;
}) {
  const [inner, setInner] = React.useState(defaultValue ?? "");
  const current = value ?? inner;
  const setValue = (v: string) => { setInner(v); onValueChange?.(v); };
  return <Ctx.Provider value={{ value: current, setValue }}><div className={className}>{children}</div></Ctx.Provider>;
}

function TabsList({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("bg-muted text-muted-foreground inline-flex h-9 items-center justify-center rounded-lg p-[3px]", className)}>{children}</div>;
}

function TabsTrigger({ value, className, children }: { value: string; className?: string; children: React.ReactNode }) {
  const t = useTabs();
  const active = t.value === value;
  return (
    <button type="button" onClick={() => t.setValue(value)}
      className={cn("data-[state=active]:bg-background data-[state=active]:text-foreground inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] disabled:opacity-50", active && "data-[state=active]:shadow-sm bg-background text-foreground shadow-sm", className)}
      data-state={active ? "active" : "inactive"}>
      {children}
    </button>
  );
}

function TabsContent({ value, className, children }: { value: string; className?: string; children: React.ReactNode }) {
  const t = useTabs();
  if (t.value !== value) return null;
  return <div data-slot="tabs-content" className={cn("flex-1 outline-none", className)}>{children}</div>;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
