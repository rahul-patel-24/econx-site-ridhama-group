"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems, siteConfig } from "@/data/site";
import { services } from "@/data/services";

export function Header() {
  const [open, setOpen] = useState(false);
  const topServices = services.slice(0, 12);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/88 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="ECONXG home">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-white sm:h-11 sm:w-11">
            <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          <span className="min-w-0">
            <span className="block text-base font-bold leading-tight text-primary">ECONXG</span>
            <span className="block text-xs font-medium text-muted-foreground">RIDHAMA Group</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) =>
            item.label === "Services" ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className="rounded-md px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary">
                  Services
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <div className="glass grid grid-cols-[1fr_1.5fr] gap-6 rounded-lg p-6">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Mega menu</p>
                      <h2 className="mt-3 text-2xl font-semibold text-primary">Certification, ESG, training, and compliance advisory</h2>
                      <Button asChild className="mt-5" size="sm">
                        <Link href="/services">View all services</Link>
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {topServices.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="rounded-md border border-transparent p-3 text-sm hover:border-border hover:bg-white"
                        >
                          <span className="block font-semibold text-primary">{service.shortTitle}</span>
                          <span className="text-xs text-muted-foreground">{service.category}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary">
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="outline" size="sm">
            <a href={`tel:${siteConfig.phone}`}><Phone className="h-4 w-4" /> Call</a>
          </Button>
          <Button asChild size="sm">
            <Link href="/contact">Book consultation</Link>
          </Button>
        </div>

        <button className="rounded-md border border-border p-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-white p-5 lg:hidden">
          <div className="flex items-center justify-between gap-4">
            <span className="font-bold text-primary">ECONXG Innovations</span>
            <button className="rounded-md border border-border p-2" onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-8 grid gap-2 pb-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md border border-border p-4 font-semibold">
                {item.label}
                <span className="mt-1 block text-sm font-normal text-muted-foreground">{item.description}</span>
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
