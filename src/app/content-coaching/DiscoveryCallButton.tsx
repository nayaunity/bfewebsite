"use client";

const bookingUrl = "https://calendly.com/naya-bfepartnerships/15-minute-chat";

export default function DiscoveryCallButton() {
  return <a className="studio-action" href={bookingUrl} onClick={() => {
    // Tracking must never delay or prevent opening the booking calendar.
    fetch("/api/links/click", {
      method: "POST", keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: "content-coaching-discovery", linkTitle: "90-Day Engagement: Discovery Call", linkUrl: bookingUrl }),
    }).catch(() => {});
  }}>Book a discovery call <span aria-hidden="true">↗</span></a>;
}
