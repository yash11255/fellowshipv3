"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { recordOfflinePayment, requestNextPayment } from "@/lib/application-actions";
import { btn, btnGhost, input } from "./ui";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Admin: after a part payment, ask for the next instalment, or record money received by bank/cash to close the balance. */
export function BalanceActions({ id, balance, nextDue, canRequest }: { id: number; balance: number; nextDue: number; canRequest: boolean }) {
  const router = useRouter();
  const [mode, setMode] = useState<"request" | "offline">(canRequest ? "request" : "offline");
  const [amount, setAmount] = useState(String(canRequest ? nextDue || balance : balance));
  const [days, setDays] = useState("7");
  const [ref, setRef] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const amt = Math.min(Number(amount) || 0, balance);
  const after = balance - amt;

  const run = () => start(async () => {
    setMsg(null);
    if (mode === "request") {
      const r = await requestNextPayment({ id, amount: amt, dueInDays: Number(days) || 7 });
      setMsg(r.ok ? { ok: true, text: `Payment link for ${inr(amt)} emailed to the candidate.` } : { ok: false, text: r.error });
    } else {
      if (!confirm(`Record ${inr(amt)} received by bank/cash (ref: ${ref || "—"})? This creates an invoice and emails the candidate.`)) return;
      const r = await recordOfflinePayment({ id, amount: amt, reference: ref });
      setMsg(r.ok ? { ok: true, text: r.fullyPaid ? "Recorded. Balance closed, candidate enrolled." : `Recorded. ${inr(r.remaining)} still due.` } : { ok: false, text: r.error });
    }
    router.refresh();
  });

  return (
    <div className="space-y-3 border-t border-[#f0f0f0] p-4 text-[13px]">
      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-grey">Collect remaining balance · {inr(balance)} due</p>
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#f1f1f1] p-1" role="radiogroup" aria-label="How is the next payment coming in?">
        {canRequest && <button type="button" role="radio" aria-checked={mode === "request"} onClick={() => setMode("request")} className={clsx("rounded-md px-2 py-1.5 font-medium", mode === "request" ? "bg-white shadow-sm" : "text-[#6b6b6b]")}>Send payment link</button>}
        <button type="button" role="radio" aria-checked={mode === "offline"} onClick={() => setMode("offline")} className={clsx("rounded-md px-2 py-1.5 font-medium", !canRequest && "col-span-2", mode === "offline" ? "bg-white shadow-sm" : "text-[#6b6b6b]")}>Received by bank / cash</button>
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <label className="block"><span className="text-[12px] font-medium">Amount ₹</span><input inputMode="numeric" className={`${input} mt-1 w-32`} value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} /></label>
        <button type="button" className="mb-1 text-[12px] text-[#005bd3] hover:underline" onClick={() => setAmount(String(balance))}>Full balance</button>
        {mode === "request"
          ? <label className="block"><span className="text-[12px] font-medium">Due in (days)</span><input inputMode="numeric" className={`${input} mt-1 w-24`} value={days} onChange={(e) => setDays(e.target.value.replace(/\D/g, ""))} /></label>
          : <label className="block grow"><span className="text-[12px] font-medium">Reference (UTR / receipt no. / &ldquo;cash&rdquo;)</span><input className={`${input} mt-1`} value={ref} onChange={(e) => setRef(e.target.value)} placeholder="e.g. UTR 4321…" /></label>}
      </div>

      <p className="rounded-lg bg-[#f6f6f7] px-3 py-2 text-[12px] text-[#4a4a4a]">
        {amt <= 0 ? "Enter an amount." : mode === "request"
          ? <>The candidate is emailed a link to pay <strong>{inr(amt)}</strong> within {Number(days) || 7} days. {after > 0 ? <>{inr(after)} will still remain after that.</> : <>That clears the full fee and enrols them.</>} They can also choose to pay the full balance from the same link.</>
          : <>Records <strong>{inr(amt)}</strong> as received, creates an invoice and emails it. {after > 0 ? <>{inr(after)} will still remain.</> : <>This <strong>closes the balance</strong> and enrols the candidate.</>}</>}
      </p>

      <button disabled={pending || amt <= 0 || (mode === "offline" && ref.trim().length < 2)} onClick={run} className={mode === "request" ? btn : btnGhost}>
        {pending ? "Working…" : mode === "request" ? `Email ${inr(amt)} payment link` : after > 0 ? `Record ${inr(amt)} received` : `Record ${inr(amt)} & close balance`}
      </button>
      {msg && <p role="status" className={`text-[13px] ${msg.ok ? "text-ok" : "text-sale"}`}>{msg.text}</p>}
    </div>
  );
}
