"use client";

import { useEffect, useRef, useState } from "react";
import { BIKES } from "@/data/bikes";
import { PREFERRED_SLOTS } from "@/lib/enquirySchema";
import { SITE_CONFIG } from "@/data/siteConfig";
import { showroomActions, useShowroomStore } from "@/state/showroomStore";

interface ApiResponseState {
  status: number;
  ok: boolean;
  error?: string;
  message: string;
  ticketId?: string;
  officialUrl?: string;
}

export function EnquiryModal() {
  const store = useShowroomStore();
  const modal = store.activeModal;
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [enquiryType, setEnquiryType] = useState<"test_ride" | "reown_exchange" | "model_enquiry" | "general_support">("test_ride");
  const [modelSlug, setModelSlug] = useState("classic-350");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredCity, setPreferredCity] = useState("Chennai");
  const [preferredDealer, setPreferredDealer] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>(PREFERRED_SLOTS[0]);
  const [currentMotorcycle, setCurrentMotorcycle] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [serverResult, setServerResult] = useState<ApiResponseState | null>(null);

  useEffect(() => {
    if (!modal) return;
    setEnquiryType(modal.enquiryType ?? "test_ride");
    setModelSlug(modal.modelSlug ?? "classic-350");
    setPreferredCity(modal.city ?? "Chennai");
    setPreferredDealer(modal.dealerName ?? "");
    setServerResult(null);
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") showroomActions.closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal]);

  if (!modal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setServerResult(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType,
          modelSlug,
          fullName,
          phone,
          email,
          preferredCity,
          preferredDealer,
          preferredDate,
          preferredTime,
          currentMotorcycle,
          notes,
          consent,
          website,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        ticketId?: string;
        officialUrl?: string;
      };
      setServerResult({
        status: res.status,
        ok: Boolean(json.ok),
        error: json.error,
        message: json.message ?? "Unexpected server response.",
        ticketId: json.ticketId,
        officialUrl: json.officialUrl,
      });
    } catch {
      setServerResult({
        status: 0,
        ok: false,
        error: "NETWORK_ERROR",
        message: "Unable to reach the enquiry endpoint. Please verify your network connection.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="re-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      data-testid="enquiry-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) showroomActions.closeModal();
      }}
    >
      <div className="re-modal-panel">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1.25rem" }}>
          <div>
            <span className="eyebrow-label">Validated Enquiry Workflow</span>
            <h2 id="enquiry-modal-title" className="display-heading" style={{ fontSize: "1.85rem", marginTop: "0.3rem" }}>
              {enquiryType === "reown_exchange"
                ? "Reown Exchange & Valuation Enquiry"
                : enquiryType === "model_enquiry"
                  ? "Model Dossier Enquiry"
                  : "Test-Ride Appointment Request"}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="re-burger"
            style={{ display: "inline-flex" }}
            aria-label="Close enquiry dialog"
            onClick={() => showroomActions.closeModal()}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate style={{ display: "grid", gap: "1rem" }}>
          {/* Honeypot field hidden from screen readers and keyboard focus */}
          <div style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true">
            <label htmlFor="re-hp-website">Website</label>
            <input
              id="re-hp-website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.9rem" }}>
            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span className="eyebrow-label">Enquiry Type</span>
              <select
                className="re-select"
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value as typeof enquiryType)}
              >
                <option value="test_ride">Book a Test Ride Request</option>
                <option value="reown_exchange">Reown Used Motorcycle Exchange</option>
                <option value="model_enquiry">Model Specification / Pricing Enquiry</option>
                <option value="general_support">General Support</option>
              </select>
            </label>

            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span className="eyebrow-label">Motorcycle Model</span>
              <select
                className="re-select"
                value={modelSlug}
                onChange={(e) => setModelSlug(e.target.value)}
              >
                {BIKES.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name} ({b.specs.displacement})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.9rem" }}>
            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Full Name *</span>
              <input
                required
                className="re-input"
                placeholder="e.g. Aarav Subramanian"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </label>

            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Indian Mobile Number *</span>
              <input
                required
                type="tel"
                className="re-input"
                placeholder="10-digit mobile (e.g. 9840012345)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>

            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Email (Optional)</span>
              <input
                type="email"
                className="re-input"
                placeholder="rider@example.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.9rem" }}>
            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Preferred City *</span>
              <input
                required
                className="re-input"
                value={preferredCity}
                onChange={(e) => setPreferredCity(e.target.value)}
              />
            </label>

            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Preferred Dealership</span>
              <input
                className="re-input"
                placeholder="Optional showroom name"
                value={preferredDealer}
                onChange={(e) => setPreferredDealer(e.target.value)}
              />
            </label>

            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Preferred Date</span>
              <input
                type="date"
                className="re-input"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
              />
            </label>

            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Preferred Slot</span>
              <select
                className="re-select"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
              >
                {PREFERRED_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {enquiryType === "reown_exchange" && (
            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Current Motorcycle (Make / Model / Year)</span>
              <input
                className="re-input"
                placeholder="e.g. Royal Enfield Classic 350 (2021)"
                value={currentMotorcycle}
                onChange={(e) => setCurrentMotorcycle(e.target.value)}
              />
            </label>
          )}

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Notes</span>
            <textarea
              className="re-textarea"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Preferred colourway, accessories, or exchange details"
            />
          </label>

          <label style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", fontSize: "0.84rem", color: "var(--text-on-dark-muted)" }}>
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              style={{ marginTop: "0.2rem", width: "18px", height: "18px", flexShrink: 0 }}
            />
            <span>
              I understand this independent showcase validates enquiries via{" "}
              <code>POST /api/enquiries</code> and does not confirm a dealership appointment unless live CRM webhook credentials are configured.
            </span>
          </label>

          {serverResult && (
            <div
              role="status"
              data-testid="enquiry-server-status"
              style={{
                padding: "1rem",
                borderRadius: "4px",
                border: `1px solid ${serverResult.ok ? "var(--brushed-brass)" : "#e36966"}`,
                background: serverResult.ok ? "rgba(197, 155, 67, 0.14)" : "rgba(184, 41, 39, 0.16)",
                color: "var(--parchment)",
              }}
            >
              <div style={{ fontWeight: 700, fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
                HTTP {serverResult.status} · {serverResult.error ?? "RECEIVED_PENDING_DEALER"}
              </div>
              <p style={{ margin: "0.35rem 0 0", fontSize: "0.9rem" }}>{serverResult.message}</p>
              {serverResult.ticketId && (
                <p style={{ margin: "0.35rem 0 0", fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}>
                  Reference ID: {serverResult.ticketId}
                </p>
              )}
              {serverResult.error === "SERVICE_UNCONFIGURED" && (
                <div style={{ marginTop: "0.7rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  <a
                    href={SITE_CONFIG.officialSiteUrl + "forms/book-a-test-ride/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="re-btn re-btn--brass"
                  >
                    Official Royal Enfield Booking Portal ↗
                  </a>
                </div>
              )}
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
            <button
              type="button"
              className="re-btn re-btn--ghost"
              onClick={() => showroomActions.closeModal()}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="re-btn re-btn--crimson"
              disabled={submitting}
              data-testid="enquiry-submit-btn"
            >
              {submitting ? "Submitting..." : "Submit Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
