"use client";

import { useEffect, useRef, useState } from "react";

/* Guided Vertex AI Discovery Assistant Modal
   Styled in VertexHand's sharp obsidian & burnt-terracotta console aesthetic. */

const QUICK_PROMPTS = [
  "I manage an online shop",
  "I need HR and payroll software",
  "I need inventory and accounting ERP",
  "I want AI workflow automation",
  "How much does a custom build cost?",
];

function getReply(input) {
  const q = input.toLowerCase();
  if (/ecommerce|e-commerce|order|shop|courier|store|অর্ডার|অনলাইন/.test(q)) {
    return "Explore FBecommerce — our Commerce OS unifies orders, live inventory, courier tracking, COD reconciliation and customer CRM. Try the E-Commerce Profit calculator in VertexHand Labs or start a requirement brief.";
  }
  if (/hrm|payroll|employee|attendance|hr|কর্মী/.test(q)) {
    return "VertexHand HRM is built for SMEs, factories and enterprise teams — covering employee profiles, attendance, leave approvals, payroll and HR analytics. Jump to Products (#projects) or generate a tailored brief in Labs (#labs).";
  }
  if (/pet|vet|পোষা/.test(q)) {
    return "PetMaya is our live digital pet-care ecosystem — uniting pet profiles, vet booking, AI symptom triage, dispensary orders and live GPS tracking. Click PetMaya in the Projects section to explore the live platform.";
  }
  if (/erp|account|inventory|manufactur|stock|rmg|textile|হিসাব/.test(q)) {
    return "Consider a custom ERP engineered like Mustakim Globals ERP — centralized accounts, party ledgers, multi-location inventory, sales, returns and role-based audit trails. Use the Requirement Builder in Labs (#labs) to map your modules.";
  }
  if (/ai|automation|automate|agent|rag|অটোমেশন/.test(q)) {
    return "Start with one repeatable workflow, clean approved data and clear human oversight. VertexHand builds RAG knowledge assistants, document intelligence and automated workflow integrations. Test potential time savings with our Automation ROI Calculator in Labs (#labs).";
  }
  if (/price|cost|budget|quote|দাম|বাজেট/.test(q)) {
    return "Open the Investment Estimator in VertexHand Labs (#labs) for an instant BDT planning range, then submit a Requirement Brief for a formal discovery scope and fixed milestone proposal.";
  }
  return "A structured discovery call is the fastest way to map scope, architecture and budget. Share your industry and goals in the Requirement Builder (#labs) or email hello@vertexhand.com directly.";
}

export default function VertexAiModal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hello — I'm Vertex AI, your guided software discovery assistant. Tell me what you want to build or automate.",
    },
  ]);
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = (text) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { role: "me", text: clean },
      { role: "ai", text: getReply(clean) },
    ]);
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        className="vertex-ai-fab"
        aria-label="Open Vertex AI discovery assistant"
        onClick={() => setOpen(true)}
      >
        <span className="vai-dot" aria-hidden="true" />
        <span>ASK VERTEX AI</span>
      </button>

      {open && (
        <div
          className="vai-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Vertex AI Discovery Assistant"
          data-lenis-prevent=""
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="vai-modal">
            <div className="vai-head">
              <div>
                <div className="kicker" style={{ marginBottom: 4 }}>
                  <span className="br">[</span> VERTEX AI <span className="br">]</span> GUIDED DISCOVERY
                </div>
                <strong style={{ fontSize: 15, fontWeight: 400 }}>
                  Explore products, architecture &amp; scoping
                </strong>
              </div>
              <button
                type="button"
                className="vai-close"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="vai-log" ref={logRef}>
              {messages.map((m, i) => (
                <div key={i} className={`vai-bubble ${m.role}`}>
                  {m.text}
                </div>
              ))}
            </div>

            <div className="vai-prompts">
              {QUICK_PROMPTS.map((p) => (
                <button key={p} type="button" onClick={() => send(p)}>
                  {p}
                </button>
              ))}
            </div>

            <form
              className="vai-form"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your business challenge..."
                aria-label="Message Vertex AI"
              />
              <button type="submit" className="btn-sharp accent">
                Send
              </button>
            </form>

            <div className="vai-foot">
              <a href="#labs" onClick={() => setOpen(false)}>
                Open Labs &amp; Calculators →
              </a>
              <a href="#contact" onClick={() => setOpen(false)}>
                Start a project ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
