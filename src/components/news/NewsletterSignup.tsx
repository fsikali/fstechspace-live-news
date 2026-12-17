/*
"use client";

import { FormEvent, useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="newsletter-section" id="subscribe">
      <div className="newsletter-content">
        <h2>
          The FSTechSpace
          <br />
          TV Briefing
        </h2>

        <p>
          Start your day with a five-minute briefing on
          markets, startups, and technology. Free, every
          weekday at 7:00 AM.
        </p>
      </div>

      <div className="newsletter-form-wrapper">
        {submitted ? (
          <p className="success-message">
            Thank you! Your email has been received in this demo.
          </p>
        ) : (
          <form
            className="newsletter-form"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              aria-label="Email address"
            />

            <button type="submit">
              Join free
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
*/