"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { projectTypes } from "@/lib/services";
import { site } from "@/lib/site";
import { FadeIn, Kicker, RevealLines } from "./ui/Reveal";

type Channel = "email" | "whatsapp";

const field =
  "peer w-full border-0 border-b border-bone/20 bg-transparent px-0 pb-3 pt-6 text-base text-bone outline-none transition-colors placeholder:text-transparent focus:border-signal focus-visible:outline-none";
const label =
  "pointer-events-none absolute left-0 top-6 origin-left text-base text-mute transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-signal peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs";

/**
 * No server or third-party form service: the enquiry is composed into the
 * visitor's own email app or WhatsApp, straight to Naga Raju.
 */
export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState<Channel | null>(null);

  const send = (channel: Channel) => {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const type = String(data.get("type") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = `Hi Naga Raju,\n\n${message}\n\nProject type: ${type}\n\n${name}\n${email}`;
    if (channel === "email") {
      const subject = `Aerolens enquiry: ${type} (${name})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(`${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    }
    setSent(channel);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send("email");
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-2 py-24 md:py-36" aria-labelledby="contact-title">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgb(242_169_59/0.12),transparent_65%)]"
      />
      <div className="container-x relative">
        <Kicker index="05">Contact</Kicker>
        <h2 id="contact-title" className="sr-only">
          Let&apos;s work together
        </h2>
        <RevealLines
          lines={[
            "Let's make",
            "something worth",
            <>
              looking <em className="font-serif font-normal italic tracking-[-0.02em] text-signal">up</em> at.
            </>,
          ]}
          className="display mt-6 text-[clamp(2.8rem,8vw,8.5rem)]"
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Form */}
          <FadeIn className="lg:col-span-7">
            <form ref={formRef} onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2" noValidate={false}>
              <div className="relative">
                <input id="name" name="name" required autoComplete="name" placeholder="Name" className={field} />
                <label htmlFor="name" className={label}>
                  Your name
                </label>
              </div>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email"
                  className={field}
                />
                <label htmlFor="email" className={label}>
                  Email
                </label>
              </div>
              <div className="relative sm:col-span-2">
                <label htmlFor="type" className="text-xs text-mute">
                  Project type
                </label>
                <select
                  id="type"
                  name="type"
                  required
                  defaultValue=""
                  className="mt-1 w-full appearance-none border-0 border-b border-bone/20 bg-transparent px-0 pb-3 pt-2 text-base text-bone outline-none focus:border-signal"
                >
                  <option value="" disabled className="bg-ink-2">
                    Select one
                  </option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t} className="bg-ink-2">
                      {t}
                    </option>
                  ))}
                </select>
                <span aria-hidden className="pointer-events-none absolute bottom-3 right-0 text-mute">
                  ↓
                </span>
              </div>
              <div className="relative sm:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Message"
                  className={`${field} resize-none`}
                />
                <label htmlFor="message" className={label}>
                  Tell me about the project: location, dates, what you need
                </label>
              </div>

              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-bone px-8 text-sm font-medium text-ink transition-colors duration-300 hover:bg-signal"
                >
                  Send by email
                  <span className="transition-transform duration-500 ease-cine group-hover:translate-x-1" aria-hidden>
                    →
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => send("whatsapp")}
                  className="inline-flex h-14 items-center justify-center rounded-full border border-bone/25 px-8 text-sm font-medium transition-colors duration-300 hover:border-bone hover:bg-bone/5"
                >
                  Send on WhatsApp
                </button>
              </div>

              <div aria-live="polite" className="min-h-6 text-sm text-mute sm:col-span-2">
                <AnimatePresence>
                  {sent && (
                    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      {sent === "email"
                        ? "Your email app should now open with the message ready to send."
                        : "WhatsApp should now open with your message ready to send."}{" "}
                      Nothing happened?{" "}
                      <a href={`mailto:${site.email}`} className="text-bone underline underline-offset-4">
                        Email directly
                      </a>
                      .
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </FadeIn>

          {/* Direct lines */}
          <FadeIn delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <dl className="divide-y divide-line border-y border-line">
              <div className="py-6">
                <dt className="kicker">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${site.email}`} className="break-all text-lg transition-colors hover:text-signal">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="py-6">
                <dt className="kicker">Phone</dt>
                <dd className="mt-2">
                  <a href={`tel:${site.phone}`} className="text-lg transition-colors hover:text-signal">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-6">
                <dt className="kicker">Follow the flights</dt>
                <dd className="mt-3 flex flex-col gap-2">
                  {site.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-1 text-lg"
                    >
                      <span className="transition-colors group-hover:text-signal">{s.label}</span>
                      <span className="text-sm text-mute">
                        {s.handle} <span aria-hidden>↗</span>
                      </span>
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
