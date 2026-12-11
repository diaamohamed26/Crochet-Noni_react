import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href="https://chat.whatsapp.com/EOtTGVQUjbt8B6rcfixbV1?s=sh&p=a&iam=2"
      target="_blank"
      rel="noreferrer"
      aria-label="Join our WhatsApp group"
    >
      <MessageCircle size={25} />
    </a>
  );
}
