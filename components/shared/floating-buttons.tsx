import Link from "next/link";
import { MessageCircle, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex flex-col gap-3 sm:bottom-5 sm:right-5">
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        aria-label="Chat on WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-white shadow-lg transition hover:-translate-y-0.5 sm:h-12 sm:w-12"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      <Link
        href="/contact"
        aria-label="Book consultation"
        className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-white shadow-lg transition hover:-translate-y-0.5 sm:h-12 sm:w-12"
      >
        <CalendarCheck className="h-5 w-5" />
      </Link>
    </div>
  );
}
