"use client";
import { useState } from "react";
import { SITE } from "@/lib/data";
export default function ContactForm() {
  const [msg, setMsg] = useState("");
  const [bad, setBad] = useState({});
  function submit(e) {
    e.preventDefault();
    const d = new FormData(e.target);
    const b = { name: !d.get("name").trim(), email: !/^\S+@\S+\.\S+$/.test(d.get("email")), msg: !d.get("msg").trim() };
    setBad(b);
    if (b.name || b.email || b.msg) return setMsg("Please enter your name, a valid email and a message.");
    setMsg("Opening your email app to send your message...");
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone")}\n\n${d.get("msg")}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry from " + d.get("name"))}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form onSubmit={submit} noValidate>
      <label>Name<input name="name" autoComplete="name" className={bad.name ? "bad" : ""} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" className={bad.email ? "bad" : ""} /></label>
      <label>Phone (optional)<input name="phone" autoComplete="tel" /></label>
      <label>Message<textarea name="msg" rows={5} className={bad.msg ? "bad" : ""} /></label>
      <button className="btn" type="submit">Send message</button>
      <p role="status">{msg}</p>
    </form>
  );
}
