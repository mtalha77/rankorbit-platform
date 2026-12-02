import { useState } from "react";
import { Link } from "react-router-dom";
import { FONT_B } from "../../lib/theme";
import { O, FONT_O, FONT_OT, glassPanel } from "../../lib/landingOcean";
import { api } from "../../lib/api";
import { PLANS, planPrice, formatMoney, normalizePlanId } from "../../lib/constants";
import { US_CA_STATES } from "../../lib/constants";
import { Btn, Input, Select } from "../atoms";

const empty = {
  name: "",
  email: "",
  businessName: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  category: "",
  website: "",
  gbpId: "",
};

/** Checkout modal only — dark ocean fields + slim custom scrollbar */
const CHECKOUT_OCEAN_CSS = `
  .checkout-ocean input[type="text"],
  .checkout-ocean input[type="email"],
  .checkout-ocean input[type="password"],
  .checkout-ocean input[type="tel"],
  .checkout-ocean input:not([type="checkbox"]),
  .checkout-ocean select {
    background: rgba(255,255,255,.06) !important;
    border-color: rgba(255,255,255,.16) !important;
    color: #fff !important;
    caret-color: #5EEAD4;
  }
  .checkout-ocean input::placeholder { color: rgba(255,255,255,.35) !important; }
  .checkout-ocean select option { background: #0a1624; color: #fff; }
  .checkout-ocean label { color: rgba(255,255,255,.62) !important; }
  .checkout-ocean input[type="checkbox"] { accent-color: #2DD4BF; }

  .checkout-ocean-panel {
    scrollbar-width: thin;
    scrollbar-color: rgba(45,212,191,.45) rgba(255,255,255,.06);
  }
  .checkout-ocean-panel::-webkit-scrollbar {
    width: 6px;
  }
  .checkout-ocean-panel::-webkit-scrollbar-track {
    background: rgba(255,255,255,.05);
    border-radius: 99px;
    margin: 8px 0;
  }
  .checkout-ocean-panel::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, rgba(94,234,212,.55), rgba(45,212,191,.35));
    border-radius: 99px;
    border: 1px solid rgba(1,6,13,.35);
  }
  .checkout-ocean-panel::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, rgba(94,234,212,.75), rgba(45,212,191,.55));
  }
`;

export function LandingCheckoutModal({ planId, cfg = {}, isMobile, onClose }) {
  const [f, setF] = useState(empty);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [detailsAccurate, setDetailsAccurate] = useState(false);
  const [tried, setTried] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const [loginHint, setLoginHint] = useState(false);

  const planKey = normalizePlanId(planId);
  const plan = PLANS[planKey];
  const price = planPrice(planKey, cfg);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));

  const cityOk = /^[A-Za-z\s]+$/.test(String(f.city || "").trim());
  const zipDigits = String(f.zip || "").replace(/\D/g, "");
  const zipOk = zipDigits.length >= 5;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(f.email || "").trim());
  const ok =
    String(f.name || "").trim() &&
    emailOk &&
    f.businessName &&
    String(f.phone || "").replace(/\D/g, "").length >= 10 &&
    f.address &&
    f.city &&
    cityOk &&
    f.state &&
    zipOk &&
    f.category &&
    acceptedTerms &&
    detailsAccurate;

  const submit = async () => {
    if (!ok) {
      setTried(true);
      return;
    }
    setSaving(true);
    setErr("");
    setLoginHint(false);
    try {
      const r = await api.landingCheckout({
        planId: planKey,
        ...f,
        zip: zipDigits,
        email: String(f.email).trim().toLowerCase(),
        name: String(f.name).trim(),
        acceptedTerms: true,
      });
      if (r.error) {
        setErr(r.error);
        if (r.accountExists) setLoginHint(true);
        return;
      }
      if (r.url) {
        window.location.href = r.url;
        return;
      }
      setErr("Could not start checkout");
    } catch (e) {
      setErr(e.message || "Network error");
    } finally {
      setSaving(false);
    }
  };

  const req = (k) => (tried && !String(f[k] || "").trim() ? "Required" : "");
  const width = isMobile ? 420 : 560;
  const title = `Subscribe · ${plan?.name || "Plan"}`;

  return (
    <div
      className="checkout-ocean"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(1,6,13,.72)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 16,
        fontFamily: FONT_OT,
        color: O.ink,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <style>{CHECKOUT_OCEAN_CSS}</style>
      <div
        className="pop checkout-ocean-panel"
        style={{
          ...glassPanel,
          background: "rgba(8,18,32,.92)",
          border: `1px solid ${O.glassBorder}`,
          borderRadius: 20,
          padding: isMobile ? 20 : 26,
          width: "100%",
          maxWidth: width,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 28px 80px rgba(0,0,0,.55)",
          color: O.ink,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div
            style={{
              fontSize: isMobile ? 18 : 20,
              fontWeight: 700,
              fontFamily: FONT_O,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: O.ink,
            }}
          >
            {title}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              background: O.glassStrong,
              border: `1px solid ${O.glassBorder}`,
              color: O.sub,
              fontSize: 18,
              cursor: "pointer",
              width: 32,
              height: 32,
              borderRadius: "50%",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        <div style={{ fontSize: 13.5, color: O.sub, marginBottom: 16, lineHeight: 1.5, fontWeight: 300 }}>
          <strong style={{ color: O.cyan, fontWeight: 700 }}>${formatMoney(price)}/mo</strong>
          {" — "}
          enter your details, then continue to secure Stripe checkout. You will set a password by email after payment.
        </div>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
          <Input label="Your name" value={f.name} onChange={(v) => set("name", v)} placeholder="Jordan Lee" required error={req("name")} />
          <Input
            label="Email"
            value={f.email}
            onChange={(v) => set("email", v)}
            placeholder="you@business.com"
            validate="email"
            required
            error={tried && !emailOk ? "Valid email required" : ""}
          />
        </div>
        <Input
          label="Business Name"
          value={f.businessName}
          onChange={(v) => set("businessName", v)}
          placeholder="Mike's Plumbing"
          required
          error={req("businessName")}
        />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
          <Input
            label="Phone"
            value={f.phone}
            onChange={(v) => set("phone", v)}
            placeholder="(555) 200-0000"
            validate="usphone"
            required
            error={tried && String(f.phone || "").replace(/\D/g, "").length < 10 ? "Valid US/Canada number required" : ""}
          />
          <Input
            label="Category"
            value={f.category}
            onChange={(v) => set("category", v)}
            placeholder="e.g. Plumbing"
            required
            error={req("category")}
          />
        </div>
        <Input label="Street Address" value={f.address} onChange={(v) => set("address", v)} placeholder="123 Main St" required error={req("address")} />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: 12 }}>
          <Input
            label="City"
            value={f.city}
            onChange={(v) => set("city", v)}
            placeholder="Austin"
            validate="alpha"
            required
            error={tried && !f.city ? "Required" : tried && f.city && !cityOk ? "Letters only" : ""}
          />
          <Select
            label="State / Province"
            value={f.state}
            onChange={(v) => set("state", v)}
            options={[{ value: "", label: "Select…" }, ...US_CA_STATES.map((s) => ({ value: s.code, label: `${s.code} — ${s.name}` }))]}
          />
          <Input
            label="ZIP"
            value={f.zip}
            onChange={(v) => set("zip", v)}
            placeholder="78701"
            validate="digits"
            maxLength={10}
            required
            error={tried && !zipDigits ? "Required" : tried && zipDigits && !zipOk ? "At least 5 digits" : ""}
          />
        </div>
        {tried && !f.state && (
          <div style={{ fontSize: 11, color: O.red, marginTop: -8, marginBottom: 10, fontWeight: 600 }}>State / Province is required</div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
          <Input label="Website (optional)" value={f.website} onChange={(v) => set("website", v)} placeholder="mikesplumbing.com" />
          <Input label="GBP link (optional)" value={f.gbpId} onChange={(v) => set("gbpId", v)} placeholder="Paste GMB link" />
        </div>

        <label
          style={{
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
            margin: "8px 0 10px",
            cursor: "pointer",
            padding: "12px 14px",
            background: O.glass,
            border: `1.5px solid ${tried && !acceptedTerms ? O.red : O.glassBorder}`,
            borderRadius: 12,
          }}
        >
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            style={{ width: 16, height: 16, marginTop: 2, accentColor: O.brand, flexShrink: 0 }}
          />
          <span style={{ fontSize: 12.5, color: O.sub, lineHeight: 1.55, fontWeight: 500 }}>
            I agree to the{" "}
            <Link to="/terms" target="_blank" rel="noopener noreferrer" style={{ color: O.cyan, fontWeight: 700 }}>
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: O.cyan, fontWeight: 700 }}>
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <label
          style={{
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
            margin: "0 0 14px",
            cursor: "pointer",
            padding: "12px 14px",
            background: O.glass,
            border: `1.5px solid ${tried && !detailsAccurate ? O.red : O.glassBorder}`,
            borderRadius: 12,
          }}
        >
          <input
            type="checkbox"
            checked={detailsAccurate}
            onChange={(e) => setDetailsAccurate(e.target.checked)}
            style={{ width: 16, height: 16, marginTop: 2, accentColor: O.brand, flexShrink: 0 }}
          />
          <span style={{ fontSize: 12.5, color: O.sub, lineHeight: 1.55, fontWeight: 500 }}>
            I confirm these business details are exact and correct.
          </span>
        </label>

        {err && (
          <div style={{ fontSize: 12.5, color: O.red, fontWeight: 700, marginBottom: 10, lineHeight: 1.45 }}>
            {err}
            {loginHint && (
              <>
                {" "}
                <Link to={`/login?plan=${encodeURIComponent(planId)}`} style={{ color: O.cyan, fontWeight: 800 }}>
                  Sign in
                </Link>
              </>
            )}
          </div>
        )}
        {tried && !ok && !err && (
          <div style={{ fontSize: 11.5, color: O.red, marginBottom: 10, fontWeight: 600 }}>
            Please fill all required fields and check both boxes.
          </div>
        )}

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap" }}>
          <Btn
            variant="ghost"
            onClick={onClose}
            disabled={saving}
            style={{
              background: O.glassStrong,
              color: O.sub,
              border: `1px solid ${O.glassBorder}`,
            }}
          >
            Cancel
          </Btn>
          <Btn
            onClick={submit}
            disabled={saving}
            style={{
              fontFamily: FONT_B,
              background: `linear-gradient(135deg,${O.brand},${O.brandDark})`,
              boxShadow: `0 8px 24px ${O.brandGlow}`,
              border: "none",
              color: "#fff",
            }}
          >
            {saving ? "Starting checkout…" : "Continue to payment →"}
          </Btn>
        </div>
      </div>
    </div>
  );
}
