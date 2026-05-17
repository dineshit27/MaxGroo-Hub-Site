import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Link, type LinkProps } from "react-router-dom";

import { cn } from "@/lib/utils";

interface SlideArrowBaseProps {
  text?: string;
  primaryColor?: string;
  className?: string;
}

export interface SlideArrowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    SlideArrowBaseProps {}

export interface SlideArrowLinkProps
  extends Omit<LinkProps, "children">,
    SlideArrowBaseProps {}

function SlideArrowContent({ text, primaryColor = "#6f3cff" }: Pick<SlideArrowBaseProps, "text" | "primaryColor">) {
  return (
    <>
      <div
        className="absolute left-0 top-0 flex h-full w-11 items-center justify-end rounded-full transition duration-200 ease-in-out group-hover/slide:w-full"
        style={{ backgroundColor: primaryColor }}
      >
        <span className="mr-3 text-white transition duration-200 ease-in-out">
          <ArrowRight size={20} />
        </span>
      </div>
      <span className="relative left-4 z-10 whitespace-nowrap px-8 font-semibold text-black transition duration-200 ease-in-out group-hover/slide:-left-3 group-hover/slide:text-white">
        {text}
      </span>
    </>
  );
}

export function SlideArrowButton({
  text = "Get Started",
  primaryColor = "#6f3cff",
  className = "",
  type = "button",
  ...props
}: SlideArrowButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "group/slide relative inline-flex min-w-fit items-center overflow-hidden rounded-full border border-white bg-white p-2 text-xl font-semibold",
        className,
      )}
      {...props}
    >
      <SlideArrowContent text={text} primaryColor={primaryColor} />
    </button>
  );
}

export function SlideArrowLink({
  text = "Get Started",
  primaryColor = "#6f3cff",
  className = "",
  ...props
}: SlideArrowLinkProps) {
  return (
    <Link
      className={cn(
        "group/slide relative inline-flex min-w-fit items-center overflow-hidden rounded-full border border-white bg-white p-2 text-xl font-semibold no-underline",
        className,
      )}
      {...props}
    >
      <SlideArrowContent text={text} primaryColor={primaryColor} />
    </Link>
  );
}