import { testimonials } from "@/data/site";

export function TestimonialSlider() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <figure
          key={testimonial.company}
          className="premium-hover reveal rounded-lg border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
          style={{ animationDelay: `${index * 0.08}s` }}
        >
          <blockquote className="text-sm leading-7 text-muted-foreground">“{testimonial.quote}”</blockquote>
          <figcaption className="mt-5">
            <p className="font-semibold text-primary">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.company}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
