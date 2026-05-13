import Link from "next/link";

const orbitServices = [
  { label: "ISO 9001", href: "/services/iso-9001", x: "50%", y: "7%" },
  { label: "ISO 14001", href: "/services/iso-14001", x: "78%", y: "20%" },
  { label: "ISO 45001", href: "/services/iso-45001", x: "84%", y: "52%" },
  { label: "ISO 27001", href: "/services/iso-27001", x: "70%", y: "80%" },
  { label: "FSSC 22000", href: "/services/fssc-22000", x: "30%", y: "80%" },
  { label: "IATF 16949", href: "/services/iatf-16949", x: "16%", y: "52%" },
  { label: "NABL 17025", href: "/services/iso-17025-nabl", x: "22%", y: "20%" },
  { label: "EcoVadis", href: "/services/ecovadis", x: "50%", y: "93%" },
];

export function ServiceOrbit() {
  return (
    <div className="float-soft relative mx-auto aspect-square w-full max-w-[520px] overflow-visible p-2 sm:p-4 lg:ml-auto">
      {orbitServices.map((service, index) => (
        <Link
          key={service.label}
          href={service.href}
          className={
            index === 0
              ? "orbit-chip-float absolute whitespace-nowrap rounded-md border border-border bg-white px-2.5 py-1.5 text-[0.68rem] font-semibold text-primary shadow-sm transition hover:border-accent hover:bg-secondary sm:px-3 sm:py-2 sm:text-sm"
              : "orbit-chip absolute whitespace-nowrap rounded-md border border-border bg-white px-2.5 py-1.5 text-[0.68rem] font-semibold text-primary shadow-sm transition hover:border-accent hover:bg-secondary sm:px-3 sm:py-2 sm:text-sm"
          }
          style={{ left: service.x, top: service.y, animationDelay: `${index * 0.12}s` }}
        >
          {service.label}
        </Link>
      ))}
    </div>
  );
}
