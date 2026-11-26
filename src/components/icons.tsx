/** Icon set: lucide monoline icons, matching the QOS line style. */
import { GraduationCap, HeartPulse, Layers, ScanText, ShoppingBag, Smartphone, Truck, Workflow, type LucideIcon } from "lucide-react";

const bySlug: Record<string, LucideIcon> = {
  "mobile-app-development": Smartphone,
  "saas-development": Layers,
  "business-automation": Workflow,
  "ai-integration": ScanText,
  healthcare: HeartPulse,
  retail: ShoppingBag,
  education: GraduationCap,
  "delivery-logistics": Truck,
};

/** Round red badge with the icon for a service or industry. */
export function SolutionIcon({ slug, size = "md" }: { slug: string; size?: "sm" | "md" | "lg" }) {
  const Icon = bySlug[slug] ?? Layers;
  const box = size === "lg" ? "size-16" : size === "sm" ? "size-6" : "size-12";
  const icon = size === "lg" ? "size-8" : size === "sm" ? "size-3.5" : "size-6";
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-full bg-brand text-on-brand ${box}`}>
      <Icon className={icon} strokeWidth={2.25} />
    </span>
  );
}

export { bySlug as solutionIcons };
