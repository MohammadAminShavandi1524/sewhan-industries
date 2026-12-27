"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

const fields = [
  {
    name: "fullName",
    type: "text",
    required: true,
    autoComplete: "name",
  },
  {
    name: "companyName",
    type: "text",
    required: true,
    autoComplete: "organization",
  },
  {
    name: "email",
    type: "email",
    required: true,
    autoComplete: "email",
  },
  {
    name: "partName",
    type: "text",
    required: false,
  },
  {
    name: "quantity",
    type: "number",
    required: false,
  },
] as const;

const allowedExtensions = ["pdf", "dwg", "dxf", "step", "stp", "igs", "iges"];

const maxFileSize = 25 * 1024 * 1024;

const inputClassName =
  "w-full min-w-0 border border-input bg-background px-3 py-2.5 text-[14px] outline-offset-0 focus:border-accent";

const rowClassName =
  "grid gap-2 border-b border-border px-3 py-3 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-center sm:px-4";

export default function RequestQuoteForm() {
  const t = useTranslations("RFQPage");

  const [submitted, setSubmitted] = useState(false);
  const [fileError, setFileError] = useState("");

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];

    input.setCustomValidity("");
    setFileError("");
    setSubmitted(false);

    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    let message = "";

    if (!extension || !allowedExtensions.includes(extension)) {
      message = t("Upload.invalidFormat");
    } else if (file.size > maxFileSize) {
      message = t("Upload.invalidSize");
    }

    setFileError(message);
    input.setCustomValidity(message);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (fileError) return;

    setSubmitted(true);
  }

  return (
    <div>
      <h1 className="text-[24px] md:text-[28px]">{t("title")}</h1>

      <p className="mt-4 text-[14px] leading-[1.9]">{t("description")}</p>

      <p className="mt-3 text-[13px] text-muted-foreground">
        {t("requiredNotice")}
      </p>

      <form
        onSubmit={handleSubmit}
        onChange={() => setSubmitted(false)}
        className="mt-6 border-t-2 border-primary"
      >
        {fields.map((field) => (
          <div key={field.name} className={rowClassName}>
            <label
              htmlFor={`rfq-${field.name}`}
              className="font-bold text-primary"
            >
              {t(`Fields.${field.name}`)}

              {field.required && (
                <span aria-hidden="true" className="ml-1 text-destructive">
                  *
                </span>
              )}
            </label>

            <input
              id={`rfq-${field.name}`}
              name={field.name}
              type={field.type}
              required={field.required}
              autoComplete={
                "autoComplete" in field ? field.autoComplete : undefined
              }
              min={field.type === "number" ? 1 : undefined}
              step={field.type === "number" ? 1 : undefined}
              className={inputClassName}
            />
          </div>
        ))}

        <div className={rowClassName}>
          <label htmlFor="rfq-drawing" className="font-bold text-primary">
            {t("Fields.drawing")}
          </label>

          <div className="min-w-0">
            <input
              id="rfq-drawing"
              name="drawing"
              type="file"
              accept=".pdf,.dwg,.dxf,.step,.stp,.igs,.iges"
              onChange={handleFileChange}
              aria-describedby="rfq-file-help"
              aria-invalid={Boolean(fileError)}
              className="block w-full text-[13px] file:mr-3 file:cursor-pointer file:border file:border-input file:bg-secondary-bg file:px-3 file:py-2"
            />

            <p
              id="rfq-file-help"
              className="mt-2 text-[12px] text-muted-foreground"
            >
              {t("Upload.notice")}
            </p>

            {fileError && (
              <p role="alert" className="mt-2 text-[13px] text-destructive">
                {fileError}
              </p>
            )}
          </div>
        </div>

        <div className={`${rowClassName} sm:items-start`}>
          <label
            htmlFor="rfq-description"
            className="font-bold text-primary sm:pt-2"
          >
            {t("Fields.projectDescription")}

            <span aria-hidden="true" className="ml-1 text-destructive">
              *
            </span>
          </label>

          <textarea
            id="rfq-description"
            name="projectDescription"
            rows={5}
            required
            maxLength={5000}
            className={`${inputClassName} resize-y`}
          />
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex items-start gap-2">
            <input
              id="rfq-agreement"
              name="agreement"
              type="checkbox"
              required
              className="mt-1 size-4 shrink-0 accent-primary"
            />

            <label htmlFor="rfq-agreement" className="text-[13px]">
              {t("Privacy.agreement")}{" "}
              <Link href="/privacy-policy" className="text-accent underline">
                {t("Privacy.link")}
              </Link>
            </label>
          </div>

          <p className="text-[12px] text-muted-foreground">{t("demoNotice")}</p>
        </div>

        <div role="status" aria-live="polite">
          {submitted && (
            <p className="mt-4 border border-border bg-secondary-bg px-4 py-3 text-[14px] text-primary">
              {t("success")}
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="submit"
            className="border border-primary bg-primary px-6 py-2.5 text-[14px] text-white hover:bg-primary-hover"
          >
            {t("submit")}
          </button>
        </div>
      </form>
    </div>
  );
}
