"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { enquirySchema, type EnquiryFormValues } from "@/lib/validation";
import { useSubmitEnquiryMutation } from "@/store/api/productsApi";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") || "";
  const initialSku = searchParams.get("sku") || "";

  const [submitEnquiry, { isLoading }] = useSubmitEnquiryMutation();
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      productName: initialProduct,
      productSku: initialSku,
      message: initialProduct
        ? `I would like to enquire about ${initialProduct}${initialSku ? ` (${initialSku})` : ""}.`
        : "",
    },
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError(null);
    try {
      const res = await submitEnquiry(values).unwrap();
      setSubmittedRef(res.referenceId);
      reset();
    } catch {
      setServerError(
        "We could not submit your enquiry right now. Please message us directly on WhatsApp."
      );
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-[var(--radius)] border border-line bg-ivory p-8 text-center">
        <CheckCircle2
          className="mx-auto size-10 text-success"
          aria-hidden="true"
        />
        <h2 className="text-h3 mt-4 text-teal">Enquiry received</h2>
        <p className="text-body mt-2 text-ink-2">
          Reference <span className="font-medium text-teal">{submittedRef}</span>.
          Our Dhaka studio team will reach out shortly via phone or WhatsApp.
        </p>
        <div className="mt-6">
          <Button variant="outline" onClick={() => setSubmittedRef(null)}>
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="contact-name" required>
          Full name
        </Label>
        <Input
          id="contact-name"
          placeholder="Your name"
          error={errors.name?.message}
          aria-required="true"
          aria-describedby={errors.name ? "contact-name-err" : undefined}
          {...register("name")}
        />
        {errors.name && (
          <p id="contact-name-err" className="mt-1.5 text-body-sm text-danger">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-phone" required>
            Phone or WhatsApp number
          </Label>
          <Input
            id="contact-phone"
            type="tel"
            placeholder="+880 1XXX-XXXXXX"
            error={errors.phone?.message}
            aria-required="true"
            aria-describedby={errors.phone ? "contact-phone-err" : undefined}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="contact-phone-err" className="mt-1.5 text-body-sm text-danger">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="contact-email">Email (optional)</Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            aria-describedby={errors.email ? "contact-email-err" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="contact-email-err" className="mt-1.5 text-body-sm text-danger">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      {initialProduct && (
        <div className="rounded-[var(--radius)] border border-line bg-ivory px-4 py-3 text-body-sm text-ink-2">
          Enquiring about:{" "}
          <span className="font-medium text-teal">{initialProduct}</span>
          {initialSku ? ` (${initialSku})` : ""}
        </div>
      )}

      <div>
        <Label htmlFor="contact-message" required>
          Message
        </Label>
        <Textarea
          id="contact-message"
          placeholder="Tell us the piece, size, or delivery city you have in mind..."
          error={errors.message?.message}
          aria-required="true"
          aria-describedby={errors.message ? "contact-message-err" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-err" className="mt-1.5 text-body-sm text-danger">
            {errors.message.message}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-body-sm text-danger">
          {serverError}
        </p>
      )}

      <Button type="submit" variant="primary" size="lg" loading={isLoading}>
        Send enquiry
      </Button>
    </form>
  );
}
