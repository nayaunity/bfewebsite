import { permanentRedirect } from "next/navigation";

// This former offer has been retired. Keep old bookmarks useful.
export default function RetiredOfferPage() {
  permanentRedirect("/work-with-naya");
}
