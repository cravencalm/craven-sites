"use client";

import { useState, type FormEvent } from "react";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "2d643669-f5db-4141-8964-748d7e0953ab";

export default function ContactForm({ studioEmail }: { studioEmail: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and message.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Craven Sites Enquiry from ${trimmedName}`,
          from_name: "Craven Sites Website",
          replyto: trimmedEmail,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          botcheck,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };

      if (!res.ok || !data.success) {
        setStatus("error");
        setFeedback(
          data.message || `Couldn't send message — please email ${studioEmail} directly.`
        );
        return;
      }

      setStatus("success");
      setFeedback("Thanks for getting in touch — we'll get back to you shortly.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(`Couldn't send message — please email ${studioEmail} directly.`);
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-input"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Tell us a bit about your website or idea..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="form-input form-textarea"
        />
      </div>

      {status === "error" && <p className="form-alert form-alert-error">{feedback}</p>}

      {status === "success" ? (
        <div className="form-alert form-alert-success">
          <FiCheckCircle className="alert-icon" />
          <div>
            <strong>Message sent</strong>
            <p>{feedback}</p>
          </div>
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary btn-full"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
          <FiArrowRight />
        </button>
      )}
    </form>
  );
}
