"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Camera, Check, CircleCheck, Info, LoaderCircle, Mail, MessageSquare, TriangleAlert } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { InstagramIcon, ViberIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { buttonClasses } from "@/components/ui/button-styles";
import { services } from "@/data/services";
import { site, smsLink, viberLink, whatsappLink } from "@/data/site";
import { l, VEHICLE_SIZES, type VehicleSize } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import { bookingSchema, formatBookingMessage, fromCalculator, todayISO, type BookingInput } from "@/lib/booking";
import { cn } from "@/lib/utils";

type Channel = "whatsapp" | "viber" | "sms" | "instagram" | "email";
type Status = "idle" | "sending" | "success" | "error" | "whatsapp" | "viber" | "sms" | "instagram";

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-ink px-4 text-white transition-colors placeholder:text-neutral-500 hover:border-white/20 focus:border-accent focus:outline-none aria-[invalid=true]:border-accent";

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-neutral-200">
        {label}
        {optional && <span className="ml-1 text-xs text-neutral-400">({optional})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-accent-text">
          {error}
        </p>
      )}
    </div>
  );
}

export function BookingForm({ emailEnabled }: { emailEnabled: boolean }) {
  const t = useTranslations("contact.form");
  const tp = useTranslations("pricing");
  const locale = useLocale() as Locale;
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const intent = useRef<Channel>("whatsapp");
  const honeypot = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [prefilled, setPrefilled] = useState(false);
  const [minDate, setMinDate] = useState<string>();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { name: "", phone: "", email: "", car: "", services: [], date: "", note: "" },
  });

  // Prenos izbora iz kalkulatora / sa stranice usluge (?size=…&items=… ili ?service=…)
  useEffect(() => {
    setMinDate(todayISO());
    const params = new URLSearchParams(window.location.search);
    const size = params.get("size") as VehicleSize | null;
    if (size && VEHICLE_SIZES.includes(size)) setValue("size", size);
    const service = params.get("service");
    if (service && services.some((s) => s.slug === service)) setValue("services", [service]);
    const items = params.get("items");
    if (items) {
      const calc = fromCalculator(items.split(","), size && VEHICLE_SIZES.includes(size) ? size : "medium", locale, tp("fromPrefix"), tp("total"));
      if (calc) {
        setValue("services", calc.slugs);
        setValue("note", calc.note);
        setPrefilled(true);
      }
    }
  }, [setValue, locale, tp]);

  const labels = {
    heading: t("message.heading"),
    name: t("message.name"),
    phone: t("message.phone"),
    email: t("message.email"),
    car: t("message.car"),
    size: t("message.size"),
    services: t("message.services"),
    date: t("message.date"),
    note: t("message.note"),
    sizes: { small: t("sizeSmall"), medium: t("sizeMedium"), large: t("sizeLarge") },
  };

  const openExternal = (url: string) => {
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
  };

  const copyMessage = async (text: string) => {
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Clipboard je opcioni — kanal se svejedno otvara
    }
  };

  const onSubmit = async (data: BookingInput) => {
    if (honeypot.current?.value) return;

    const msg = formatBookingMessage(data, labels, locale);

    if (intent.current === "whatsapp") {
      openExternal(whatsappLink(msg));
      setStatus("whatsapp");
      return;
    }

    if (intent.current === "sms") {
      window.location.href = smsLink(msg);
      setStatus("sms");
      return;
    }

    if (intent.current === "viber") {
      await copyMessage(msg);
      window.location.href = viberLink();
      setStatus("viber");
      return;
    }

    if (intent.current === "instagram") {
      await copyMessage(msg);
      openExternal(site.social.instagramDm);
      setStatus("instagram");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const err = (name: keyof BookingInput) => (errors[name] ? t(`errors.${name}`) : undefined);
  const a11y = (name: keyof BookingInput) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {prefilled && (
        <p className="flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-sm text-neutral-200">
          <Info aria-hidden="true" className="size-4 shrink-0 text-accent-text" />
          {t("prefilled")}
        </p>
      )}

      {/* Honeypot protiv botova — skriveno od korisnika */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input ref={honeypot} type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("name")} label={t("name")} error={err("name")}>
          <input {...register("name")} {...a11y("name")} autoComplete="name" className={inputCls} />
        </Field>
        <Field id={id("phone")} label={t("phone")} error={err("phone")}>
          <input {...register("phone")} {...a11y("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+381 6x xxx xxxx" className={inputCls} />
        </Field>
        <Field id={id("email")} label={t("email")} optional={t("optional")} error={err("email")}>
          <input {...register("email")} {...a11y("email")} type="email" inputMode="email" autoComplete="email" className={inputCls} />
        </Field>
        <Field id={id("car")} label={t("car")} error={err("car")}>
          <input {...register("car")} {...a11y("car")} placeholder={t("carPlaceholder")} className={inputCls} />
        </Field>
      </div>

      <fieldset aria-describedby={errors.size ? `${id("size")}-error` : undefined}>
        <legend className="mb-2 text-sm font-medium text-neutral-200">{t("size")}</legend>
        <div className="grid grid-cols-3 gap-2">
          {VEHICLE_SIZES.map((s) => (
            <label
              key={s}
              className="flex h-12 cursor-pointer items-center justify-center rounded-xl border border-line text-sm text-neutral-300 transition-colors hover:border-white/25 has-[:checked]:border-accent has-[:checked]:bg-accent/10 has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-text"
            >
              <input type="radio" value={s} {...register("size")} className="sr-only" />
              {labels.sizes[s]}
            </label>
          ))}
        </div>
        {errors.size && (
          <p id={`${id("size")}-error`} role="alert" className="mt-2 text-sm text-accent-text">
            {t("errors.size")}
          </p>
        )}
      </fieldset>

      <fieldset aria-describedby={errors.services ? `${id("services")}-error` : undefined}>
        <legend className="mb-2 text-sm font-medium text-neutral-200">{t("services")}</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <label
              key={s.slug}
              className="group/chip flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-neutral-300 transition-colors hover:border-white/25 has-[:checked]:border-accent has-[:checked]:bg-accent/10 has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-text"
            >
              <input type="checkbox" value={s.slug} {...register("services")} className="peer sr-only" />
              <span aria-hidden="true" className="grid size-4 place-items-center rounded-full border border-neutral-600 group-has-[:checked]/chip:border-accent group-has-[:checked]/chip:bg-accent">
                <Check className="hidden size-2.5 text-white group-has-[:checked]/chip:block" />
              </span>
              {l(s.title, locale)}
            </label>
          ))}
        </div>
        {errors.services && (
          <p id={`${id("services")}-error`} role="alert" className="mt-2 text-sm text-accent-text">
            {t("errors.services")}
          </p>
        )}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("date")} label={t("date")} error={err("date")}>
          <input {...register("date")} {...a11y("date")} type="date" min={minDate} className={cn(inputCls, "[color-scheme:dark]")} />
        </Field>
      </div>

      <Field id={id("note")} label={t("note")} optional={t("optional")} error={err("note")}>
        <textarea {...register("note")} {...a11y("note")} rows={4} placeholder={t("notePlaceholder")} className={cn(inputCls, "h-auto resize-y py-3")} />
      </Field>

      <div className="rounded-2xl border border-dashed border-white/20 bg-ink-2/70 p-5">
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-text">
            <Camera className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-sans text-sm font-semibold text-white">
              {locale === "sr" ? "Brza foto-procena (preporučeno)" : "Quick photo estimate (recommended)"}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              {locale === "sr"
                ? "Za najtačniju cenu pošalji 2–3 slike auta direktno na WhatsApp ili Viber (po danu, izbliza ogrebotine ili zaprljan enterijer)."
                : "For the most accurate quote, send 2–3 photos directly on WhatsApp or Viber (in daylight, close-ups of scratches or interior condition)."}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={whatsappLink(
                  locale === "sr"
                    ? "Zdravo, šaljem slike automobila za brzu procenu detailinga."
                    : "Hi, I'm sending photos of my car for a quick detailing quote.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("outline", "sm", "border-[#25D366]/40 text-emerald-200 hover:border-[#25D366] hover:bg-[#25D366]/10")}
              >
                <WhatsappIcon size={15} />
                {locale === "sr" ? "Pošalji slike na WhatsApp" : "Send photos on WhatsApp"}
              </a>
              <a
                href={viberLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("outline", "sm", "border-[#7360f2]/40 text-indigo-200 hover:border-[#7360f2] hover:bg-[#7360f2]/10")}
              >
                <ViberIcon size={15} />
                {locale === "sr" ? "Otvori Viber" : "Open Viber"}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-3 pt-2 sm:grid-cols-2">
        <button
          type="submit"
          onClick={() => (intent.current = "whatsapp")}
          className={buttonClasses("primary", "lg", "bg-[#1fa855] shadow-[0_10px_40px_-10px_rgba(37,211,102,0.5)] hover:bg-[#25D366]")}
        >
          <WhatsappIcon size={18} />
          {t("sendWhatsapp")}
        </button>
        <button
          type="submit"
          onClick={() => (intent.current = "viber")}
          className={buttonClasses("primary", "lg", "bg-[#7360f2] shadow-[0_10px_40px_-10px_rgba(115,96,242,0.5)] hover:bg-[#8270ff]")}
        >
          <ViberIcon size={18} />
          {t("sendViber")}
        </button>
        <button type="submit" onClick={() => (intent.current = "sms")} className={buttonClasses("outline", "lg")}>
          <MessageSquare aria-hidden="true" className="size-4" />
          {t("sendSms")}
        </button>
        <button type="submit" onClick={() => (intent.current = "instagram")} className={buttonClasses("outline", "lg")}>
          <InstagramIcon size={18} />
          {t("sendInstagram")}
        </button>
        {emailEnabled && (
          <button
            type="submit"
            onClick={() => (intent.current = "email")}
            disabled={status === "sending"}
            className={buttonClasses("outline", "lg", "sm:col-span-2")}
          >
            {status === "sending" ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : <Mail aria-hidden="true" className="size-4" />}
            {status === "sending" ? t("sending") : t("sendEmail")}
          </button>
        )}
      </div>

      <div aria-live="polite">
        {(status === "success" || status === "whatsapp" || status === "viber" || status === "sms" || status === "instagram") && (
          <p className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {status === "success"
              ? t("success")
              : status === "whatsapp"
                ? t("whatsappOpened")
                : status === "viber"
                  ? t("viberOpened")
                  : status === "sms"
                    ? t("smsOpened")
                    : t("instagramOpened")}
          </p>
        )}
        {status === "error" && (
          <p className="flex items-start gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-red-200">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {t("error")}
          </p>
        )}
      </div>
    </form>
  );
}
