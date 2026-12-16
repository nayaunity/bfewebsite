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

export type ProposalKind = "workshop" | "advisory";

export function buildProposalDraft(form: FormData, kind: ProposalKind = "workshop") {
  const field = (name: string) => String(form.get(name) ?? "").trim();
  const advisory = kind === "advisory";
  const type = advisory ? "advisory" : workshopType(field("engagement"));
  if (!type || !field("name") || !field("email") || !field("organization")) return null;

  const subject = type === "advisory"
    ? "Private advisory proposal request | Executive AI Content Advisory"
    : `Workshop proposal request | ${workshopTypes[type]}`;
  const fields = [
    ["Name", "name"], ["Work email", "email"], ["Organization / agency", "organization"],
    ...(advisory ? [
      ["Role", "role"], ["Executive content challenge", "challenge"],
      ["Desired start date", "timing"], ["Existing communications support", "support"],
    ] : [
      ["Expected participants", "participants"], ["Communications challenge", "challenge"],
      ["Preferred timing", "timing"],
    ]),
    ["Referring agency or partner", "referrer"],
  ];
  const details = fields.filter(([, key]) => field(key)).map(([label, key]) => `${label}: ${field(key)}`);
  const introduction = type === "advisory"
    ? "I’d like to request a proposal for private, one-to-one Executive AI Content Advisory."
    : `I’d like to request a proposal for executive thought leadership training.\r\n\r\nWorkshop for: ${workshopTypes[type]}`;
  const body = [
    "Hi Naya,", "", introduction, "", ...details,
    ...(advisory && field("referrer") ? ["", "Please coordinate next steps with the referring partner."] : []),
  ].join("\r\n");
  return {
    type,
    href: `mailto:${proposalAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    text: `To: ${proposalAddress}\nSubject: ${subject}\n\n${body}`,
  };
}
