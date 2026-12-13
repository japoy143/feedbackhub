import { Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";
/** The two plan cards.
`
action
` lets each page decide what the button does.
*/
export function PricingCards({ action }: { action?: (planId: "free" | "pro") => React.ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {Object.values(PLANS).map((plan) => (
        <Card
          key={plan.id}
          className={cn(plan.id === "pro" && "border-zinc-900 ring-1 ring-zinc-900")}
        >
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
            <CardDescription>
              <span className="text-3xl font-bold text-zinc-900">{plan.priceLabel}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <ul className="flex flex-col gap-2 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check className="size-4 text-green-600" aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
            {action?.(plan.id)}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
