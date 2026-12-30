import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

/** Title in the left column, content on the right. Collapses to one column on mobile. */
const SectionLayout = ({ id, title, children, className, dark }: Props) => (
  <section
    id={id}
    className={cn(
      "py-20 md:py-28",
      dark ? "bg-primary text-primary-foreground" : "bg-background text-foreground",
      className
    )}
  >
    <div className="container grid gap-10 md:grid-cols-12 md:items-baseline md:gap-8">
      <h2 className="font-display text-2xl font-medium leading-tight md:col-span-4 md:text-3xl">{title}</h2>
      <div className="md:col-span-8">{children}</div>
    </div>
  </section>
);

export default SectionLayout;
