import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "Refund, cancellation and batch-transfer policy for programmes at Arthroscopy College, Gurugram.",
  alternates: { canonical: "/refund-policy" },
};

const h2 = "mt-10 text-[22px] font-semibold tracking-[-0.02em]";
const p = "mt-3 text-[16px] leading-relaxed text-ink/75";
const ul = "mt-3 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-ink/75";

export default function RefundPolicy() {
  return (
    <div className="page max-w-4xl py-10 md:py-16">
      <h1 className="text-[clamp(2.2rem,1.4rem+2.6vw,3.75rem)] font-semibold leading-[1] tracking-[-0.04em]">Refund &amp; Cancellation Policy</h1>
      <p className="mt-4 text-[14px] text-ink/50">Last updated 8 December 2026</p>

      <p className={`${p} mt-10`}>This policy applies to all fees paid to Arthroscopy College for its fellowships, courses, workshops and internships, whether paid online through this website (via Razorpay) or by any other method.</p>

      <h2 className={h2}>Fees are non-refundable</h2>
      <p className={p}>Seats in each batch are limited and are reserved for you as soon as you pay. Because a reserved seat cannot be offered to another applicant, <strong>all fees paid, including the booking deposit and any balance payment, are non-refundable</strong> if you cancel or do not attend.</p>

      <h2 className={h2}>Transfer to a later batch</h2>
      <ul className={ul}>
        <li>If you can no longer attend, you may <strong>transfer once</strong> to a later batch of the same programme, at no extra charge, subject to seat availability.</li>
        <li>Request the transfer in writing (email or WhatsApp) <strong>at least 7 days before your batch starts</strong>.</li>
        <li>The amount you have paid is carried over in full. Any fee difference for the new batch, or any outstanding balance, must be paid before it starts.</li>
        <li>A transferred seat cannot be transferred again, refunded, or passed to another person.</li>
      </ul>

      <h2 className={h2}>If we cancel or reschedule a batch</h2>
      <p className={p}>If Arthroscopy College cancels a batch, or changes its dates and you cannot attend the new dates, you can choose either to move to another batch or to receive a <strong>full refund</strong> of everything you have paid.</p>

      <h2 className={h2}>Unpaid balance</h2>
      <p className={p}>Where a booking deposit applies, the balance must be paid by the due date shown on your payment page and in your email. If it is not paid in time, the seat is released to the next applicant, and the deposit is treated as a cancellation under this policy (non-refundable, eligible for one transfer).</p>

      <h2 className={h2}>Duplicate or failed payments</h2>
      <p className={p}>If you are charged twice for the same payment, or money is debited but the payment fails, the extra or failed amount is refunded in full. Write to us with your payment reference.</p>

      <h2 className={h2}>How refunds are paid</h2>
      <p className={p}>Approved refunds are made to the original payment method (card, UPI or bank account) within <strong>7–10 working days</strong> of approval. Your bank may take a few more days to show the credit.</p>

      <h2 className={h2}>Contact</h2>
      <p className={p}>
        For transfers, cancellations or refund requests, contact our admissions team:<br />
        Email: <a href="mailto:orthosportin@gmail.com" className="font-semibold text-ink underline">orthosportin@gmail.com</a><br />
        Phone / WhatsApp: <a href="tel:+919650620870" className="font-semibold text-ink underline">+91 96506 20870</a> (Mon–Sat)<br />
        Arthroscopy College, F-10/4, Basement, Golf Course Rd, DLF Phase 1, Sector 27, Gurugram, Haryana 122001
      </p>
    </div>
  );
}
