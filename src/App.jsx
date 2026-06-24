import { useState } from "react";

const workshops = [
  {
    id: 1,
    title: "UI/UX Design Fundamentals",
    instructor: "Priya Nair",
    date: "July 12, 2026",
    time: "10:00 AM – 1:00 PM IST",
    seats: 18,
    enrolled: 11,
    tag: "Design",
    tagColor: "#b031d6",
    desc: "Master the core principles of user-centered design, wireframing, and prototyping using Figma.",
    price: "₹1,499",
  },
  {
    id: 2,
    title: "React & Modern Frontend Dev",
    instructor: "Arun Selvam",
    date: "July 19, 2026",
    time: "2:00 PM – 6:00 PM IST",
    seats: 20,
    enrolled: 14,
    tag: "Engineering",
    tagColor: "#1d8da8",
    desc: "Deep-dive into React hooks, state management, and building production-ready component systems.",
    price: "₹1,999",
  },
  {
    id: 3,
    title: "AI Tools for Product Teams",
    instructor: "Meera Krishnan",
    date: "July 26, 2026",
    time: "11:00 AM – 3:00 PM IST",
    seats: 15,
    enrolled: 9,
    tag: "Product",
    tagColor: "#ec8e21",
    desc: "Learn how to integrate AI-assisted workflows into product development, research, and roadmapping.",
    price: "₹1,799",
  },
  {
    id: 4,
    title: "Data Storytelling with Python",
    instructor: "Rajan Pillai",
    date: "August 2, 2026",
    time: "9:00 AM – 12:00 PM IST",
    seats: 12,
    enrolled: 5,
    tag: "Data",
    tagColor: "#096a77",
    desc: "Turn raw datasets into compelling visual narratives using Python, Pandas, and Matplotlib.",
    price: "₹1,299",
  },
];

const steps = ["Browse", "Register", "Confirm"];

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" style={{ width: 28, height: 28 }}>
    <circle cx="12" cy="12" r="12" fill="#2f6eb6" />
    <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SeatBar = ({ enrolled, seats }) => {
  const pct = Math.round((enrolled / seats) * 100);
  const left = seats - enrolled;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94A3B8", marginBottom: 5 }}>
        <span>{enrolled}/{seats} enrolled</span>
        <span style={{ color: left <= 4 ? "#F5A623" : "#64748B" }}>{left} seats left</span>
      </div>
      <div style={{ height: 4, borderRadius: 99, background: "#1E3050", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, borderRadius: 99, background: pct > 80 ? "#F5A623" : "#00C2A8", transition: "width .4s" }} />
      </div>
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", org: "", level: "Beginner" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (ws) => { setSelected(ws); setStep(1); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Enter a valid email address.";
    if (!form.phone.match(/^\d{10}$/)) e.phone = "Enter a 10-digit mobile number.";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setStep(2);
    setTimeout(() => setSubmitted(true), 100);
  };

  const reset = () => { setStep(0); setSelected(null); setForm({ name: "", email: "", phone: "", org: "", level: "Beginner" }); setErrors({}); setSubmitted(false); };

  const confirmId = selected ? `WS${selected.id}-${Date.now().toString(36).toUpperCase().slice(-6)}` : "";

  return (
    <div style={{ minHeight: "100vh", background: "#0A1628", fontFamily: "'Inter', 'Segoe UI', sans-serif", color: "#F7F4EF", paddingBottom: 60 }}>

      {/* Header */}
      <header style={{ background: "#31dda9", borderBottom: "1px solid #1E3050", padding: "0 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#00C2A8,#0891B2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900 }}>W</div>
            <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: "-0.3px" }}>WorkshopHub</span>
            <span style={{ background: "#082c69", color: "#00C2A8", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99, letterSpacing: 1 }}>COIMBATORE</span>
          </div>
          <span style={{ fontSize: 13, color: "#64748B" }}>June 2026 Season</span>
        </div>
      </header>

      {/* Progress */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 40 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, fontSize: 13, border: "2px solid",
                  borderColor: i < step ? "#1f9b7c" : i === step ? "#00C2A8" : "#1E3050",
                  background: i < step ? "#288b51" : i === step ? "transparent" : "#0F1B2D",
                  color: i < step ? "#531a79" : i === step ? "#00C2A8" : "#334155",
                  transition: "all .3s",
                }}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: i <= step ? "#00C2A8" : "#334155", letterSpacing: 0.5, whiteSpace: "nowrap" }}>{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div style={{ flex: 1, height: 2, background: i < step ? "#00C2A8" : "#1E3050", margin: "0 8px", marginBottom: 20, transition: "background .3s" }} />
              )}
            </div>
          ))}
        </div>

        {/* STEP 0: Browse */}
        {step === 0 && (
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-0.8px", marginBottom: 4 }}>Upcoming Workshops</h1>
            <p style={{ color: "#64748B", fontSize: 14, marginBottom: 28 }}>Choose a session to register · All workshops held online via Zoom</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 20 }}>
              {workshops.map(ws => (
                <div key={ws.id} style={{ background: "#0F1B2D", border: "1px solid #1E3050", borderRadius: 16, padding: 24, display: "flex", flexDirection: "column", gap: 14, transition: "border-color .2s, transform .2s", cursor: "pointer" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#00C2A8"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#1E3050"; e.currentTarget.style.transform = "translateY(0)"; }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span style={{ background: ws.tagColor + "22", color: ws.tagColor, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99, letterSpacing: 0.5 }}>{ws.tag}</span>
                    <span style={{ fontWeight: 900, fontSize: 18, color: "#F7F4EF" }}>{ws.price}</span>
                  </div>
                  <div>
                    <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 4, letterSpacing: "-0.3px" }}>{ws.title}</h2>
                    <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.5 }}>{ws.desc}</p>
                  </div>
                  <div style={{ fontSize: 12, color: "#6f8db6", display: "flex", flexDirection: "column", gap: 3 }}>
                    <span>👤 {ws.instructor}</span>
                    <span>📅 {ws.date} · {ws.time}</span>
                  </div>
                  <SeatBar enrolled={ws.enrolled} seats={ws.seats} />
                  <button onClick={() => handleSelect(ws)} style={{ marginTop: 4, background: "linear-gradient(135deg,#00C2A8,#0891B2)", color: "#0A1628", fontWeight: 800, fontSize: 14, border: "none", borderRadius: 10, padding: "11px 0", cursor: "pointer", letterSpacing: 0.3 }}>
                    Reserve My Spot →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 1: Register */}
        {step === 1 && selected && (
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            {/* Selected workshop pill */}
            <div style={{ background: "#242f3f", border: "1px solid #1E3050", borderRadius: 12, padding: "14px 20px", marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, color: "#0ba38f", fontWeight: 700, letterSpacing: 1, marginBottom: 2 }}>REGISTERING FOR</div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>{selected.title}</div>
                <div style={{ fontSize: 12, color: "#58749c", marginTop: 2 }}>{selected.date} · {selected.price}</div>
              </div>
              <button onClick={() => setStep(0)} style={{ background: "none", border: "1px solid #1E3050", color: "#64748B", fontSize: 12, borderRadius: 8, padding: "6px 12px", cursor: "pointer" }}>Change</button>
            </div>

            <h2 style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.5px", marginBottom: 20 }}>Your Details</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                { key: "name", label: "Full Name", placeholder: "e.g. Anika Sharma", type: "text" },
                { key: "email", label: "Email Address", placeholder: "you@example.com", type: "email" },
                { key: "phone", label: "Mobile Number", placeholder: "10-digit number", type: "tel" },
                { key: "org", label: "Organisation / College", placeholder: "Optional", type: "text" },
              ].map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#94A3B8", letterSpacing: 0.5, marginBottom: 7 }}>{label.toUpperCase()}</label>
                  <input type={type} value={form[key]} placeholder={placeholder}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    style={{ width: "100%", background: "#0F1B2D", border: `1px solid ${errors[key] ? "#EF4444" : "#1E3050"}`, borderRadius: 10, padding: "12px 14px", fontSize: 14, color: "#F7F4EF", outline: "none", boxSizing: "border-box", transition: "border-color .2s" }}
                    onFocus={e => { if (!errors[key]) e.target.style.borderColor = "#00C2A8"; }}
                    onBlur={e => { if (!errors[key]) e.target.style.borderColor = "#1E3050"; }}
                  />
                  {errors[key] && <p style={{ fontSize: 11, color: "#EF4444", marginTop: 4 }}>{errors[key]}</p>}
                </div>
              ))}

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#94A3B8", letterSpacing: 0.5, marginBottom: 7 }}>EXPERIENCE LEVEL</label>
                <div style={{ display: "flex", gap: 10 }}>
                  {["Beginner", "Intermediate", "Advanced"].map(lvl => (
                    <button key={lvl} onClick={() => setForm(f => ({ ...f, level: lvl }))}
                      style={{ flex: 1, padding: "10px 0", borderRadius: 10, border: `1.5px solid ${form.level === lvl ? "#00C2A8" : "#1E3050"}`, background: form.level === lvl ? "#00C2A822" : "transparent", color: form.level === lvl ? "#00C2A8" : "#64748B", fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all .2s" }}>
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={handleSubmit} style={{ marginTop: 8, background: "linear-gradient(135deg,#00C2A8,#0891B2)", color: "#0A1628", fontWeight: 800, fontSize: 15, border: "none", borderRadius: 12, padding: "14px 0", cursor: "pointer", letterSpacing: 0.3 }}>
                Complete Registration →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Confirmation */}
        {step === 2 && selected && (
          <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
            {/* Stamp animation */}
            <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: 100, height: 100, border: "3px solid #00C2A8", borderRadius: "50%", marginBottom: 24, animation: submitted ? "stamp .4s cubic-bezier(.36,.07,.19,.97)" : "none" }}>
              <span style={{ fontSize: 36 }}>🎉</span>
            </div>
            <style>{`
              @keyframes stamp {
                0%   { transform: scale(2); opacity: 0; }
                60%  { transform: scale(.95); opacity: 1; }
                80%  { transform: scale(1.05); }
                100% { transform: scale(1); }
              }
            `}</style>

            <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: "-0.7px", marginBottom: 6 }}>You're Registered!</h2>
            <p style={{ color: "#64748B", fontSize: 14, marginBottom: 32 }}>A confirmation has been sent to <strong style={{ color: "#F7F4EF" }}>{form.email}</strong></p>

            {/* Ticket */}
            <div style={{ background: "#0F1B2D", border: "1px solid #1E3050", borderRadius: 20, overflow: "hidden", textAlign: "left", marginBottom: 28 }}>
              <div style={{ background: "linear-gradient(135deg,#00C2A8,#0891B2)", padding: "20px 24px" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#0A1628", letterSpacing: 2, opacity: 0.7, marginBottom: 6 }}>REGISTRATION TICKET</div>
                <div style={{ fontWeight: 900, fontSize: 20, color: "#0A1628", letterSpacing: "-0.4px" }}>{selected.title}</div>
              </div>
              <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  ["Attendee", form.name],
                  ["Date & Time", `${selected.date} · ${selected.time}`],
                  ["Instructor", selected.instructor],
                  ["Level", form.level],
                  ["Amount Paid", selected.price],
                  ["Booking ID", confirmId],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                    <span style={{ color: "#64748B", fontWeight: 600 }}>{k}</span>
                    <span style={{ color: "#F7F4EF", fontWeight: 700, textAlign: "right" }}>{v}</span>
                  </div>
                ))}
                <div style={{ borderTop: "1px dashed #1E3050", paddingTop: 14, display: "flex", alignItems: "center", gap: 8 }}>
                  <CheckIcon />
                  <span style={{ color: "#00C2A8", fontWeight: 700, fontSize: 13 }}>Registration Confirmed</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={reset} style={{ flex: 1, background: "none", border: "1.5px solid #1E3050", color: "#94A3B8", fontWeight: 700, fontSize: 14, borderRadius: 12, padding: "12px 0", cursor: "pointer" }}>
                Register Another
              </button>
              <button onClick={() => alert("📄 Ticket saved! (In production this would download a PDF)")} style={{ flex: 1, background: "linear-gradient(135deg,#00C2A8,#0891B2)", color: "#0A1628", fontWeight: 800, fontSize: 14, border: "none", borderRadius: 12, padding: "12px 0", cursor: "pointer" }}>
                Download Ticket
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}