export const workshopTypes = {
  executive: "Individual executive",
  team: "Leadership team",
  agency: "Agency client",
  vc: "VC portfolio",
};

export const proposalAddress = "naya@bfepartnerships.com";

export function workshopType(value: string | null) {
  return value && Object.hasOwn(workshopTypes, value) ? value as keyof typeof workshopTypes : "";
}

export function buildWorkshopDraft(form: FormData) {
  const field = (name: string) => String(form.get(name) ?? "").trim();
  const type = workshopType(field("engagement"));
  if (!type || !field("name") || !field("email") || !field("organization")) return null;

  const subject = `Workshop proposal request | ${workshopTypes[type]}`;
  const details = [
    ["Name", "name"], ["Work email", "email"], ["Organization / agency", "organization"],
    ["Expected participants", "participants"], ["Communications challenge", "challenge"],
    ["Preferred timing", "timing"], ["Referring agency or partner", "referrer"],
  ].filter(([, key]) => field(key)).map(([label, key]) => `${label}: ${field(key)}`);
  const body = [
    "Hi Naya,", "", "I’d like to request a proposal for executive thought leadership training.", "",
    `Workshop for: ${workshopTypes[type]}`, ...details,
  ].join("\r\n");
  return {
    type,
    href: `mailto:${proposalAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    text: `To: ${proposalAddress}\nSubject: ${subject}\n\n${body}`,
  };
}
