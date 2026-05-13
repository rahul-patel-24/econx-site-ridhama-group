import { Car, FlaskConical, HardHat, Laptop, Microscope, PackageCheck, Pill, Shirt, Truck, Utensils, Factory, Sparkles } from "lucide-react";
import { industries } from "@/data/site";

const iconMap = [Factory, Utensils, Car, Pill, Microscope, Laptop, FlaskConical, Shirt, Sparkles, Truck, HardHat, PackageCheck];

export function IndustryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {industries.map((industry, index) => {
        const Icon = iconMap[index % iconMap.length];
        return (
        <div key={industry} className="group rounded-lg border border-border bg-white p-6 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl">
          <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-secondary text-primary transition group-hover:bg-accent group-hover:text-white">
            <Icon className="h-9 w-9" strokeWidth={1.8} />
          </div>
          <p className="mt-5 text-lg font-semibold text-primary">{industry}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Standards mapped to site risks, buyer expectations, and audit evidence.</p>
        </div>
      )})}
    </div>
  );
}
