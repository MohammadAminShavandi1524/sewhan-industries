"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

const fields = [
  {
    name: "fullName",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    name: "companyName",
    type: "text",
    autoComplete: "organization",
    required: true,
  },
  {
    name: "country",
    type: "text",
    autoComplete: "country-name",
    required: false,
  },
  {
    name: "email",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  {
    name: "phone",
    type: "tel",
    autoComplete: "tel",
    required: false,
  },
] as const;

const departments = ["general", "sales", "engineering", "quality"] as const;

const inputClassName =
  "w-full border border-input bg-background px-3 py-2.5 text-[14px] outline-offset-0 focus:border-accent";

const rowClassName =
  "grid gap-2 border-b border-border px-3 py-3 sm:grid-cols-[160px_minmax(0,1fr)] sm:items-center sm:px-4";

export default function ContactForm() {
  const t = useTranslations("ContactPage");

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(true);
  }

  return (
    <section id="contact-form" className="scroll-mt-6">
      <h2 className="mb-4 text-[21px]">{t("Form.title")}</h2>

      <p className="mb-4 text-[13px] text-muted-foreground">
        {t("Form.requiredNotice")}
      </p>

      <form
        onSubmit={handleSubmit}
        onChange={() => setSubmitted(false)}
        className="border-t-2 border-primary"
      >
        {fields.map((field) => (
          <div key={field.name} className={rowClassName}>
            <label
              htmlFor={`contact-${field.name}`}
              className="font-bold text-primary"
            >
              {t(`Form.Fields.${field.name}`)}

              {field.required && (
                <span aria-hidden="true" className="ml-1 text-destructive">
                  *
                </span>
              )}
            </label>

            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.required}
              maxLength={200}
              className={inputClassName}
            />
          </div>
        ))}

        <div className={rowClassName}>
          <label
            htmlFor="contact-department"
            className="font-bold text-primary"
          >
            {t("Form.Fields.department")}
          </label>

          <select
            id="contact-department"
            name="department"
            defaultValue="general"
            className={inputClassName}
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {t(`Departments.${department}`)}
              </option>
            ))}
          </select>
        </div>

        <div className={rowClassName}>
          <label htmlFor="contact-subject" className="font-bold text-primary">
            {t("Form.Fields.subject")}
            <span aria-hidden="true" className="ml-1 text-destructive">
              *
            </span>
          </label>

          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={200}
            className={inputClassName}
          />
        </div>

        <div className={`${rowClassName} sm:items-start`}>
          <label
            htmlFor="contact-message"
            className="font-bold text-primary sm:pt-2"
          >
            {t("Form.Fields.message")}
            <span aria-hidden="true" className="ml-1 text-destructive">
              *
            </span>
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            maxLength={5000}
            className={`${inputClassName} resize-y`}
          />
        </div>

        <div role="status" aria-live="polite">
          {submitted && (
            <p className="mt-4 border border-border bg-secondary-bg px-4 py-3 text-[14px] text-primary">
              {t("Form.success")}
            </p>
          )}
        </div>

        <div className="mt-5 flex justify-center">
          <button
            type="submit"
            className="border border-primary bg-primary px-6 py-2.5 text-[14px] text-white hover:bg-primary-hover"
          >
            {t("Form.submit")}
          </button>
        </div>
      </form>
    </section>
  );
}
