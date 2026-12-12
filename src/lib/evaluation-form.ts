// Sends "Request Custom Evaluation" to the company's existing Google Form
// (the one embedded at https://www.robotai.info/contact). Runs in the browser
// so it also works on static hosting.
export const EVALUATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScsEYCDeI-LL5TSzJlFvueTVTPfT3AzcxOJ_s8W82pbrVMsKQ/formResponse";

// Values must match the Google Form's "Your Interest" choices exactly.
export const INTERESTS = ["Technical", "Business", "Investor"] as const;
export type Interest = (typeof INTERESTS)[number];

export type EvaluationRequest = {
  name: string;
  email: string;
  interest: Interest;
  company: string;
  application: string;
  notes: string;
};

const clean = (s: string, max: number) => s.trim().slice(0, max);

export function buildEvaluationPayload(r: EvaluationRequest): URLSearchParams {
  if (!INTERESTS.includes(r.interest)) throw new Error("Invalid interest");
  const email = clean(r.email, 255);
  const name = clean(r.name, 100);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Invalid email");
  if (!name) throw new Error("Name required");
  // The Google Form has no Company / Application questions, so they travel in Notes.
  const notes = [
    `Company: ${clean(r.company, 150)}`,
    `Application: ${clean(r.application, 100)}`,
    clean(r.notes, 2000),
  ]
    .filter((line) => !/^(Company|Application): $/.test(line) && line !== "")
    .join("\n");
  return new URLSearchParams({
    "entry.1154732239": email,
    "entry.106118704": name,
    "entry.575403791": r.interest,
    "entry.621295887": notes,
  });
}

export async function submitEvaluationRequest(r: EvaluationRequest): Promise<void> {
  // Google Forms sends no CORS headers: the reply is opaque, a network failure still throws.
  await fetch(EVALUATION_FORM_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: buildEvaluationPayload(r),
  });
}
