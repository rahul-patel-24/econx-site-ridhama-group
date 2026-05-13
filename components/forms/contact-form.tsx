"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  return (
    <form className="grid gap-5 rounded-lg border border-border bg-white p-6 shadow-sm" action="/contact" aria-label="Consultation inquiry form">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" placeholder="Your name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" placeholder="Organization name" />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@company.com" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" placeholder="+91" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="service">Service interest</Label>
        <Input id="service" name="service" placeholder="ISO 9001, FSSC 22000, EcoVadis, training..." />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Requirement</Label>
        <Textarea id="message" name="message" placeholder="Tell us about your sites, current certification status, and target timeline." />
      </div>
      <Button type="submit" className="w-fit"><Send className="h-4 w-4" /> Submit inquiry</Button>
    </form>
  );
}
