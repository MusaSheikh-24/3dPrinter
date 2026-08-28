"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

interface FormValues {
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "submitting" | "success";

const INITIAL_VALUES: FormValues = {
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FormErrors {
    const errors: FormErrors = {};
    if (values.firstName.trim().length < 2)
        errors.firstName = "At least 2 characters.";
    if (values.lastName.trim().length < 2)
        errors.lastName = "At least 2 characters.";
    if (!EMAIL_REGEX.test(values.email.trim()))
        errors.email = "Enter a valid email address.";
    if (values.subject.trim().length < 2) errors.subject = "Subject is required.";
    if (values.message.trim().length < 10)
        errors.message = "At least 10 characters.";
    return errors;
}

const inputClasses =
    "w-full rounded-lg border bg-surface px-4 py-2.5 text-sm text-primary placeholder:text-muted/50 transition-all duration-300 focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(40,169,255,0.15)]";

function borderColor(hasError: boolean) {
    return hasError ? "border-red-400" : "border-border";
}

export default function ContactForm() {
    const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<Status>("idle");

    const handleChange = (field: keyof FormValues, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const validationErrors = validate(values);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setStatus("submitting");
        // Frontend-only simulation — no backend connected.
        window.setTimeout(() => setStatus("success"), 1200);
    };

    const handleReset = () => {
        setValues(INITIAL_VALUES);
        setErrors({});
        setStatus("idle");
    };

    return (
        <div className="h-full rounded-2xl border border-border bg-white p-6 sm:p-8">
            {status === "success" ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <CheckCircle2 size={28} />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-primary">
                        Message sent successfully.
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                        Thanks for reaching out. We&apos;ll get back to you soon.
                    </p>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                    >
                        Send another message
                        <ArrowRight size={14} />
                    </button>
                </div>
            ) : (
                <>
                    <h2 className="text-xl font-bold text-primary">Send Us a Message</h2>
                    <p className="mt-2 text-sm text-muted">
                        Tell us what you&apos;re working on and we&apos;ll get back to
                        you.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="firstName"
                                    className="mb-1.5 block text-sm font-medium text-primary"
                                >
                                    First Name
                                </label>
                                <input
                                    id="firstName"
                                    type="text"
                                    value={values.firstName}
                                    onChange={(e) => handleChange("firstName", e.target.value)}
                                    aria-invalid={!!errors.firstName}
                                    aria-describedby={
                                        errors.firstName ? "firstName-error" : undefined
                                    }
                                    className={`${inputClasses} ${borderColor(!!errors.firstName)}`}
                                />
                                {errors.firstName && (
                                    <p id="firstName-error" className="mt-1 text-xs text-red-500">
                                        {errors.firstName}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="lastName"
                                    className="mb-1.5 block text-sm font-medium text-primary"
                                >
                                    Last Name
                                </label>
                                <input
                                    id="lastName"
                                    type="text"
                                    value={values.lastName}
                                    onChange={(e) => handleChange("lastName", e.target.value)}
                                    aria-invalid={!!errors.lastName}
                                    aria-describedby={
                                        errors.lastName ? "lastName-error" : undefined
                                    }
                                    className={`${inputClasses} ${borderColor(!!errors.lastName)}`}
                                />
                                {errors.lastName && (
                                    <p id="lastName-error" className="mt-1 text-xs text-red-500">
                                        {errors.lastName}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-1.5 block text-sm font-medium text-primary"
                            >
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={values.email}
                                onChange={(e) => handleChange("email", e.target.value)}
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? "email-error" : undefined}
                                className={`${inputClasses} ${borderColor(!!errors.email)}`}
                            />
                            {errors.email && (
                                <p id="email-error" className="mt-1 text-xs text-red-500">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="subject"
                                className="mb-1.5 block text-sm font-medium text-primary"
                            >
                                Subject
                            </label>
                            <input
                                id="subject"
                                type="text"
                                value={values.subject}
                                onChange={(e) => handleChange("subject", e.target.value)}
                                aria-invalid={!!errors.subject}
                                aria-describedby={errors.subject ? "subject-error" : undefined}
                                className={`${inputClasses} ${borderColor(!!errors.subject)}`}
                            />
                            {errors.subject && (
                                <p id="subject-error" className="mt-1 text-xs text-red-500">
                                    {errors.subject}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="mb-1.5 block text-sm font-medium text-primary"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                value={values.message}
                                onChange={(e) => handleChange("message", e.target.value)}
                                aria-invalid={!!errors.message}
                                aria-describedby={errors.message ? "message-error" : undefined}
                                className={`${inputClasses} ${borderColor(
                                    !!errors.message
                                )} min-h-[140px] resize-y`}
                            />
                            {errors.message && (
                                <p id="message-error" className="mt-1 text-xs text-red-500">
                                    {errors.message}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={status === "submitting"}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-6px_rgba(40,169,255,0.45)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
                        >
                            {status === "submitting" ? (
                                <>
                                    <Loader2 size={16} className="animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    Send Message
                                    <ArrowRight size={15} />
                                </>
                            )}
                        </button>
                    </form>
                </>
            )}
        </div>
    );
}