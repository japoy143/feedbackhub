//src/lib/form-state.ts
/**
 * The shape every form action returns to the browser.
 * useActionState() in the form component receives this object.
 */
export type FormState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;

  /**
   * What the user typed, so the form can refill itself after an error.
   */
  values?: Record<string, string>;
};

/**
 * Read text fields from a FormData object:
 * { title: "...", body: "..." }
 */
export function getFormValues(formData: FormData, fields: string[]) {
  return Object.fromEntries(fields.map((field) => [field, String(formData.get(field) ?? "")]));
}
