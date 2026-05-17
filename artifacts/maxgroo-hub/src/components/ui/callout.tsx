import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Info, CheckCircle2, AlertTriangle, AlertCircle } from "lucide-react";

const calloutVariants = cva(
  "relative w-full rounded-xl border p-4 [&>svg~*]:pl-9 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground border-border [&>svg]:text-blue-500",
        success: "bg-green-500/5 text-green-700 border-green-500/20 dark:text-green-400 [&>svg]:text-green-500",
        warning: "bg-yellow-500/5 text-yellow-700 border-yellow-500/20 dark:text-yellow-400 [&>svg]:text-yellow-500",
        error: "bg-red-500/5 text-red-700 border-red-500/20 dark:text-red-400 [&>svg]:text-red-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const iconMap = {
  default: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
};

interface CalloutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof calloutVariants> {
  icon?: React.ElementType;
}

const Callout = React.forwardRef<HTMLDivElement, CalloutProps>(
  ({ className, variant, icon, children, ...props }, ref) => {
    const Icon = icon || (variant ? iconMap[variant as keyof typeof iconMap] : iconMap.default);

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(calloutVariants({ variant }), className)}
        {...props}
      >
        <Icon className="h-5 w-5" />
        {children}
      </div>
    );
  }
);
Callout.displayName = "Callout";

const CalloutTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("mb-1 font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
CalloutTitle.displayName = "CalloutTitle";

const CalloutContent = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm [&_p]:leading-relaxed", className)}
    {...props}
  />
));
CalloutContent.displayName = "CalloutContent";

export { Callout, CalloutTitle, CalloutContent };
