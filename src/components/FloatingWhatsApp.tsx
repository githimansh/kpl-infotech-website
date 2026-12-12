"use client";

import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const message = encodeURIComponent("Hello KPL Infotech, I would like to know more about your services.");
  return (
    <a
      className="floating-whatsapp"
      href={`https://wa.me/918935914369?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KPL Infotech on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={27} strokeWidth={2.2} />
      <span>WhatsApp</span>
    </a>
  );
}
