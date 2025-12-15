import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "555391297006";
  const message = encodeURIComponent("Olá! Gostaria de mais informações sobre a Barbearia Exemplo.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5C] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 animate-pulse-gold"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
};

export default WhatsAppButton;
