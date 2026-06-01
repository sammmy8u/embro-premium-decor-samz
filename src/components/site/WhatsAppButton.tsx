import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2347010600063"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Embro Paint and Decor on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
      <span className="relative flex items-center gap-2 bg-[#25D366] text-white pl-4 pr-5 py-3 rounded-full shadow-elegant hover:scale-105 transition-transform">
        <MessageCircle className="size-5" />
        <span className="font-medium text-sm hidden sm:inline">Chat with us</span>
      </span>
    </a>
  );
}
