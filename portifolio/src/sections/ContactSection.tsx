import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Glass, Section } from "../ui";
import { contactChannels } from "../lib/contact";
import { sendEmail } from "../api/email.Api";

type Status = "idle" | "sending" | "sent" | "error" | "invalid";

export function ContactSection() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const [name, email, phone, message] = ["name", "email", "phone", "message"].map((k) => String(data.get(k) ?? "").trim());
    if (!name || !email || !message) return setStatus("invalid");
    setStatus("sending");
    try {
      const res = await sendEmail(name, email, phone, message);
      if (!res.ok) throw new Error("send failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const messages: Partial<Record<Status, string>> = {
    sending: t("site.sending"), sent: t("site.sent"), error: t("site.error"), invalid: t("site.required"),
  };

  return (
    <Section from="contato">
      <div className="ct">
        <div>
          <p className="eyebrow">{t("site.cEy")}</p>
          <h1 className="h2">{t("site.cTitle")}</h1>
          <p className="hl" style={{ marginBottom: 28 }}>{t("site.cLead")}</p>
          <div className="chs">
            {contactChannels().map((c) => (
              <Glass as="a" className="ch" key={c.key} href={c.href} target="_blank" rel="noopener noreferrer">
                <span>{c.label}<small>{c.detail}</small></span>
                <span aria-hidden="true">→</span>
              </Glass>
            ))}
          </div>
        </div>
        <Glass as="form" className="form" onSubmit={onSubmit} noValidate>
          <label className="fld">{t("site.fName")}<input name="name" autoComplete="name" placeholder={t("site.phName")} required /></label>
          <label className="fld">E-mail<input name="email" type="email" autoComplete="email" inputMode="email" placeholder={t("site.phMail")} required /></label>
          <label className="fld">{t("site.fPhone")}<input name="phone" type="tel" autoComplete="tel" inputMode="tel" /></label>
          <label className="fld">{t("site.fMsg")}<textarea name="message" placeholder={t("site.phMsg")} required /></label>
          <button className="btn" type="submit" disabled={status === "sending"}>{t("site.send")}</button>
          <p className={`msg${status === "error" || status === "invalid" ? " err" : ""}`} role="status">{messages[status] ?? ""}</p>
        </Glass>
      </div>
    </Section>
  );
}
