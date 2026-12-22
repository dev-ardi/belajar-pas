"use client";

import { useRef, useState } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { identitySchema, type IdentityFormValues } from "@/lib/validation";

interface IdentityFormProps {
  initialValues?: IdentityFormValues | null;
  onBack: () => void;
  onSubmitValid: (values: IdentityFormValues) => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
}

export function IdentityForm({ initialValues, onBack, onSubmitValid }: IdentityFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [email, setEmail] = useState(initialValues?.email ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<{ name: boolean; email: boolean }>({
    name: false,
    email: false,
  });

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  function validateField(field: "name" | "email", value: string): string | undefined {
    const fieldSchema = identitySchema.shape[field];
    const result = fieldSchema.safeParse(value);
    return result.success ? undefined : result.error.issues[0]?.message;
  }

  function handleNameChange(value: string) {
    setName(value);
    if (errors.name) {
      const nextErr = validateField("name", value);
      setErrors((prev) => ({ ...prev, name: nextErr }));
    }
  }

  function handleEmailChange(value: string) {
    setEmail(value);
    if (errors.email) {
      const nextErr = validateField("email", value);
      setErrors((prev) => ({ ...prev, email: nextErr }));
    }
  }

  function handleBlur(field: "name" | "email") {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const value = field === "name" ? name : email;
    const message = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: message }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = identitySchema.safeParse({ name, email });

    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email") && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setTouched({ name: true, email: true });
      setErrors(fieldErrors);

      if (fieldErrors.name) {
        nameRef.current?.focus();
      } else if (fieldErrors.email) {
        emailRef.current?.focus();
      }
      return;
    }

    setErrors({});
    onSubmitValid(parsed.data);
  }

  return (
    <div className="mx-auto w-full max-w-[540px] rounded-[16px] border border-border bg-background p-6 sm:p-8">
      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full bg-[#E9FAF0] px-3 py-1 text-xs font-semibold text-[#15803D]">
          Seluruh 8 pertanyaan terjawab
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-brand-navy text-balance">
          Satu langkah lagi untuk melihat hasilmu
        </h1>
        <p className="text-sm leading-relaxed text-text-secondary sm:text-[15px]">
          Masukkan nama dan alamat email untuk menampilkan laporan gaya belajar dan rekomendasi
          aktivitas yang dipersonalisasi untukmu.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="quiz-name" className="block text-sm font-semibold text-brand-navy">
            Nama Lengkap{" "}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </label>
          <input
            ref={nameRef}
            id="quiz-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Contoh: Nadya Putri…"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={Boolean(touched.name && errors.name)}
            aria-describedby={errors.name ? "quiz-name-error" : undefined}
            className={`min-h-12 w-full rounded-[10px] border bg-background px-3.5 text-base text-foreground placeholder:text-text-muted transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring ${
              errors.name ? "border-destructive" : "border-input hover:border-brand-navy/40"
            }`}
          />
          {errors.name && (
            <p
              id="quiz-name-error"
              role="alert"
              aria-live="polite"
              className="flex items-center gap-1.5 text-xs font-medium text-destructive"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quiz-email" className="block text-sm font-semibold text-brand-navy">
            Alamat Email{" "}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </label>
          <input
            ref={emailRef}
            id="quiz-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="none"
            enterKeyHint="done"
            placeholder="Contoh: nadya@email.com…"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={errors.email ? "quiz-email-error quiz-email-hint" : "quiz-email-hint"}
            className={`min-h-12 w-full rounded-[10px] border bg-background px-3.5 text-base text-foreground placeholder:text-text-muted transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring ${
              errors.email ? "border-destructive" : "border-input hover:border-brand-navy/40"
            }`}
          />
          {errors.email && (
            <p
              id="quiz-email-error"
              role="alert"
              aria-live="polite"
              className="flex items-center gap-1.5 text-xs font-medium text-destructive"
            >
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
          <p
            id="quiz-email-hint"
            className="flex items-start gap-2 pt-1 text-xs leading-relaxed text-text-muted"
          >
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
            <span>
              Informasi ini hanya disimpan sementara di browser selama sesi berlangsung dan tidak
              dikirim ke server atau layanan eksternal.
            </span>
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-border bg-background px-4 text-sm font-semibold text-brand-slate transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Kembali ke Pertanyaan 8
          </button>

          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px sm:text-base"
          >
            Lihat Hasil Kuis
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
