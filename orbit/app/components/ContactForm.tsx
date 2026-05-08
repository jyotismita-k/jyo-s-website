"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      service: formData.get("service"),
      details: formData.get("details"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      event.currentTarget.reset();
      setState("success");
      setMessage("Thank you. Your message has been sent successfully.");
    } catch {
      setState("error");
      setMessage("Something went wrong. Please try again or email directly.");
    }
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <label>
        Full name
        <input name="name" type="text" required placeholder="Your full name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required placeholder="you@company.com" />
      </label>
      <label>
        Organization
        <input name="company" type="text" placeholder="Company or institution" />
      </label>
      <label>
        Service needed
        <select name="service" required defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          <option value="AI Policy and Governance">AI Policy and Governance</option>
          <option value="Public Affairs Strategy">Public Affairs Strategy</option>
          <option value="Geopolitical and Political Risk">Geopolitical and Political Risk</option>
          <option value="Research and Briefings">Research and Briefings</option>
          <option value="Other">Other</option>
        </select>
      </label>
      <label>
        Project details
        <textarea
          name="details"
          rows={5}
          required
          placeholder="Share your goals, timeline, and the support you need."
        />
      </label>
      <button className="btn btn-primary" type="submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Sending..." : "Submit inquiry"}
      </button>
      {message ? (
        <p className={state === "success" ? "form-message success" : "form-message error"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
