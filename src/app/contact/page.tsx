import { redirect } from "next/navigation";

// Existing contact links land in the same enquiry composer as the homepage.
export default function ContactPage() {
  redirect("/#contact");
}
