"use client";

import { useState } from "react";
import { Github, Linkedin, CheckCircle2, Send } from "lucide-react";

export default function ProofSubmissionCard() {
  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Mock/demo only — no network call, nothing persisted.
    setSubmitted(true);
  }

  return (
    <div className="card p-5 sm:p-6 flex flex-col gap-5">
      <span className="eyebrow">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
        Submission / Proof of Work
      </span>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted">
            <Github className="w-3.5 h-3.5" />
            GitHub commit / repo link
          </span>
          <input
            type="text"
            value={githubUrl}
            onChange={(e) => {
              setGithubUrl(e.target.value);
              setSubmitted(false);
            }}
            placeholder="github.com/your-username/abtalks-day12"
            className="w-full rounded-xl bg-white/[0.03] border border-border px-4 py-3 text-sm text-ink2 placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-violet-500/50 focus:bg-white/[0.05]"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted">
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn post link
          </span>
          <input
            type="text"
            value={linkedinUrl}
            onChange={(e) => {
              setLinkedinUrl(e.target.value);
              setSubmitted(false);
            }}
            placeholder="linkedin.com/posts/your-name_day12-abtalks"
            className="w-full rounded-xl bg-white/[0.03] border border-border px-4 py-3 text-sm text-ink2 placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-violet-500/50 focus:bg-white/[0.05]"
          />
        </label>

        <button type="submit" className="btn-primary w-full sm:w-fit">
          {submitted ? "Resubmit Proof" : "Submit Proof"}
          <Send className="w-4 h-4" />
        </button>

        {submitted && (
          <div className="flex items-center gap-2 rounded-xl bg-mint/10 border border-mint/25 px-4 py-3 animate-fadeUp">
            <CheckCircle2 className="w-4 h-4 text-mint shrink-0" strokeWidth={2.2} />
            <p className="text-mint text-sm">Proof submitted — great work today.</p>
          </div>
        )}

        <p className="text-muted text-[11px] font-mono leading-relaxed">
          Demo only — links aren&apos;t verified or stored anywhere yet.
        </p>
      </form>
    </div>
  );
}
