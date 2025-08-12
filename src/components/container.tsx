import { cn } from "@/lib/utils";
import React from "react";

export const Container = ({
  children,
  className,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={cn(`${className} max-w-6xl px-8 py-4`)}>{children}</div>
  );
};
