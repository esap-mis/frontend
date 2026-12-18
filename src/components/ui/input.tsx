"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Input.displayName = "Input";

interface FieldProps {
  label?: string;
  error?: string;
  required?: boolean;
}

const InputField = ({ label, error, required, className, ...inputProps }: FieldProps & React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{label}{required && " *"}</label>}
      <Input className={cn(error && "border-destructive focus-visible:ring-destructive", className)} {...inputProps} />
      {error && <span className="text-destructive text-xs">{error}</span>}
    </div>
  );
}

export { Input, InputField };
