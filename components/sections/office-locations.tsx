import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { offices } from "@/data/site";

export function OfficeLocations() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {offices.map((office, index) => (
        <article
          key={office.city}
          className="premium-hover reveal rounded-lg border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl sm:p-6"
          style={{ animationDelay: `${index * 0.06}s` }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{office.region}</p>
              <h3 className="mt-2 text-2xl font-semibold text-primary">{office.city}</h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{office.country}</p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <MapPin className="h-6 w-6" />
            </span>
          </div>
          <div className="mt-6 space-y-4 text-sm text-muted-foreground">
            <p className="flex gap-3 leading-6">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{office.address}</span>
            </p>
            <a href={`mailto:${office.email}`} className="flex min-w-0 gap-3 leading-6 hover:text-primary">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span className="break-all">{office.email}</span>
            </a>
            <a href={`tel:${office.phone}`} className="flex gap-3 leading-6 hover:text-primary">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{office.phone}</span>
            </a>
            <p className="flex gap-3 leading-6">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{office.hours}</span>
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
