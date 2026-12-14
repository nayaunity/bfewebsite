"use client";
import { useState } from "react";
import SubscribeModal from "@/components/SubscribeModal";

export default function NewsletterButton() {
  const [open, setOpen] = useState(false);
  return <><button className="studio-action" onClick={() => setOpen(true)}>Subscribe to the notes <span aria-hidden="true">↗</span></button><SubscribeModal isOpen={open} onClose={() => setOpen(false)} /></>;
}
