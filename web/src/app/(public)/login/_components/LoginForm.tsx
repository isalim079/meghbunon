"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock } from "lucide-react";
import { loginSchema, type LoginFormValues } from "@/lib/validation";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const [submitted, setSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[var(--radius)] border border-line bg-ivory p-8 text-center">
        <Clock className="mx-auto size-9 text-gold-700" aria-hidden="true" />
        <h2 className="text-h3 mt-4 text-teal">
          Customer accounts are coming soon
        </h2>
        <p className="text-body mt-3 text-ink-2">
          We are currently taking all orders directly via WhatsApp with zero
          account needed — and your saved Wishlist already works automatically
          on this device.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="primary" asChild>
            <Link href="/shop">Continue shopping</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/wishlist">View wishlist</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="login-email" required>
          Email address
        </Label>
        <Input
          id="login-email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          aria-required="true"
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1.5 text-body-sm text-danger">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="login-password" required>
          Password
        </Label>
        <Input
          id="login-password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          aria-required="true"
          {...register("password")}
        />
        {errors.password && (
          <p className="mt-1.5 text-body-sm text-danger">
            {errors.password.message}
          </p>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth>
        Sign in
      </Button>
    </form>
  );
}
