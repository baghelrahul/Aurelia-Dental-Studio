// ============================================================
// COMPANY CONFIG — identical on every Pixelotech project.
// Owned by the platform team; do not change per-project.
// ============================================================
const FORMS_ENDPOINT = "https://form-submission.pixelotech.com/submit";
// ============================================================

import { site } from "@/lib/site";

export type FormSubmission = {
  /** Which form on the site: "contact", "appointment", "newsletter", ... */
  form: string;
  /** The user-entered fields */
  fields: Record<string, string>;
};

export async function submitForm({ form, fields }: FormSubmission): Promise<{ ok: boolean }> {
  const body = new URLSearchParams({
    ...fields,
    site: site.domain,
    form,
  });
  const res = await fetch(FORMS_ENDPOINT, { method: "POST", body });
  return { ok: res.ok };
}
