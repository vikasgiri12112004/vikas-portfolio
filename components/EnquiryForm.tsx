"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

const projectTypes = [
  "Short-form Video Editing",
  "YouTube Video Editing",
  "Reels / Shorts",
  "Thumbnail Design",
  "Social Media Content",
  "Video Ads",
  "Other",
];

const budgets = [
  "Under $50",
  "$50 – $100",
  "$100 – $250",
  "$250 – $500",
  "$500+",
  "Not sure yet",
];

type FormState = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  details: string;
  website: string;
};

type Errors = Partial<Record<keyof FormState | "form", string>>;

const initialState: FormState = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  details: "",
  website: "",
};

const fieldBase =
  "w-full border-0 border-b border-[#2a2118] bg-transparent px-0 py-4 text-base text-[#fff7ed] outline-none transition placeholder:text-[#8b7a63]/55 focus:border-[#b88745]";

function validate(values: FormState) {
  const errors: Errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!emailRegex.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.projectType) errors.projectType = "Select a project type.";
  if (!values.budget) errors.budget = "Select a budget range.";
  if (!values.details.trim()) errors.details = "Project details are required.";
  else if (values.details.trim().length < 20) errors.details = "Please add a little more detail.";

  return errors;
}

function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return <p className="mt-2 text-xs font-medium text-[#f7c76b]">{children}</p>;
}

export function EnquiryForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  const update = (field: keyof FormState, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccess("");

    const clientErrors = validate(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setErrors(data.errors ?? { form: data.message ?? "Something went wrong. Please try again." });
        return;
      }

      setValues(initialState);
      setErrors({});
      setSuccess(data.message ?? "Thanks! Your enquiry has been sent. I'll get back to you soon.");
    } catch {
      setErrors({ form: "Could not send the enquiry. Please email whosvikas@gmail.com directly." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-7" noValidate>
      <input
        aria-hidden="true"
        tabIndex={-1}
        autoComplete="off"
        value={values.website}
        onChange={(event) => update("website", event.target.value)}
        className="hidden"
        name="website"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#8b7a63]">Name</span>
          <input
            className={cn(fieldBase, errors.name && "border-[#b88745]")}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Your name"
            autoComplete="name"
            required
          />
          <FieldError>{errors.name}</FieldError>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#8b7a63]">Email</span>
          <input
            className={cn(fieldBase, errors.email && "border-[#b88745]")}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            type="email"
            required
          />
          <FieldError>{errors.email}</FieldError>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#8b7a63]">Project Type</span>
          <select
            className={cn(fieldBase, "appearance-none", errors.projectType && "border-[#b88745]")}
            value={values.projectType}
            onChange={(event) => update("projectType", event.target.value)}
            required
          >
            <option value="">Select one</option>
            {projectTypes.map((type) => (
              <option key={type} value={type} className="bg-[#0b0805] text-[#fff7ed]">
                {type}
              </option>
            ))}
          </select>
          <FieldError>{errors.projectType}</FieldError>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#8b7a63]">Budget</span>
          <select
            className={cn(fieldBase, "appearance-none", errors.budget && "border-[#b88745]")}
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            required
          >
            <option value="">Select range</option>
            {budgets.map((budget) => (
              <option key={budget} value={budget} className="bg-[#0b0805] text-[#fff7ed]">
                {budget}
              </option>
            ))}
          </select>
          <FieldError>{errors.budget}</FieldError>
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[#8b7a63]">Project Details</span>
        <textarea
          className={cn(fieldBase, "min-h-44 resize-y leading-7", errors.details && "border-[#b88745]")}
          value={values.details}
          onChange={(event) => update("details", event.target.value)}
          placeholder="Tell me about your project, deliverables, timeline, and anything else I should know."
          required
        />
        <FieldError>{errors.details}</FieldError>
      </label>

      {errors.form ? (
        <div className="border-l border-[#b88745] bg-[#120d07] px-4 py-3 text-sm text-[#c8b89d]">
          {errors.form}
        </div>
      ) : null}

      {success ? (
        <div className="border-l border-[#b88745] bg-[#120d07] px-4 py-3 text-sm text-[#f7c76b]">
          {success}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="group relative inline-flex w-full items-center justify-center border border-[#b88745] bg-[#b88745] px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#090604] transition hover:bg-[#f7c76b] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <span className="relative z-10">{isSubmitting ? "Sending…" : "Send Enquiry →"}</span>
      </button>
    </form>
  );
}
