"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";

type ContactFormProps = {
  fallbackEmail: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(
  field: keyof FormErrors,
  value: string,
): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    return trimmed.length === 0 ? "Please enter your name." : undefined;
  }
  if (field === "email") {
    return !EMAIL_REGEX.test(trimmed)
      ? "Please enter a valid email address."
      : undefined;
  }
  if (field === "message") {
    return trimmed.length < 10
      ? "Please enter a message of at least 10 characters."
      : undefined;
  }
  return undefined;
}

export function ContactForm({ fallbackEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
  }, [status]);

  const mailtoHref =
    fallbackEmail === "#" || fallbackEmail.startsWith("mailto:")
      ? fallbackEmail
      : `mailto:${fallbackEmail}`;

  const handleBlur = (field: keyof FormErrors, value: string) => {
    const error = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    if (website.trim().length > 0) {
      setStatus("success");
      return;
    }

    const nextErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json()) as { ok: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setSubmitError(
          data.error || "Something went wrong while sending your message.",
        );
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setSubmitError("Network error while sending your message.");
    }
  };

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} className="py-4 outline-none">
        <h2 className="text-[20px] leading-[1.2] font-semibold md:text-[22px]">
          Thanks, I&apos;ll reply soon
        </h2>
        <p className="mt-2 text-base text-muted">
          Your message has been received.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <h2 className="text-[20px] leading-[1.2] font-semibold md:text-[22px]">
        Or send a message
      </h2>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-semibold text-ink"
        >
          Name
        </label>
        <input
          ref={nameRef}
          id="contact-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) {
              setErrors((prev) => ({
                ...prev,
                name: validateField("name", e.target.value),
              }));
            }
          }}
          onBlur={() => handleBlur("name", name)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="mt-2 min-h-11 w-full rounded-[var(--radius-card)] border-2 border-ink bg-paper px-3 py-2 text-base text-ink"
        />
        {errors.name ? (
          <p id="contact-name-error" className="mt-1 text-[14px] text-accent">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-semibold text-ink"
        >
          Email
        </label>
        <input
          ref={emailRef}
          id="contact-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) {
              setErrors((prev) => ({
                ...prev,
                email: validateField("email", e.target.value),
              }));
            }
          }}
          onBlur={() => handleBlur("email", email)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className="mt-2 min-h-11 w-full rounded-[var(--radius-card)] border-2 border-ink bg-paper px-3 py-2 text-base text-ink"
        />
        {errors.email ? (
          <p id="contact-email-error" className="mt-1 text-[14px] text-accent">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-ink"
        >
          Message
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) {
              setErrors((prev) => ({
                ...prev,
                message: validateField("message", e.target.value),
              }));
            }
          }}
          onBlur={() => handleBlur("message", message)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className="mt-2 w-full rounded-[var(--radius-card)] border-2 border-ink bg-paper px-3 py-2 text-base text-ink"
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="mt-1 text-[14px] text-accent"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      {status === "error" && submitError ? (
        <div role="alert" className="text-[14px] text-accent">
          <p>{submitError}</p>
          <p className="mt-1 text-ink">
            You can also{" "}
            <a
              href={mailtoHref}
              className="font-semibold underline underline-offset-4 hover:text-accent"
            >
              email me directly
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="mt-2">
        <Button
          type="submit"
          variant="filled"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Send"}
        </Button>
      </div>
    </form>
  );
}

