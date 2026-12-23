"use client";

import { useState, type FormEvent } from "react";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

export default function ContactForm({ studioEmail }: { studioEmail: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thanks for getting in touch — I'll get back to you soon.");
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
