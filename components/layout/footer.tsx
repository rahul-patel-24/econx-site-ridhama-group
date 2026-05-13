import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navItems, offices, siteConfig } from "@/data/site";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-xl font-bold text-primary">{siteConfig.shortName}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
            ISO certification, ESG readiness, product compliance, training, and business excellence consultancy for Vadodara, Gujarat, India, and global markets.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /> {siteConfig.phone}</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> {siteConfig.email}</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> Vadodara, Gujarat, India</p>
          </div>
        </div>
        <div>
          <h2 className="font-semibold text-primary">Company</h2>
          <div className="mt-4 grid gap-2 text-sm">
            {navItems.slice(0, 6).map((item) => (
              <Link key={item.href} href={item.href} className="text-muted-foreground hover:text-primary">{item.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-semibold text-primary">Popular services</h2>
          <div className="mt-4 grid gap-2 text-sm">
            {services.slice(0, 8).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="text-muted-foreground hover:text-primary">
                {service.shortTitle}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-semibold text-primary">Locations</h2>
          <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
            {offices.map((office) => (
              <p key={office.city}>{office.city}, {office.country}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5">
        <div className="container flex flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 ECONXG Innovations (RIDHAMA Group). All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
