import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    content: "Rua Exemplo, 123 - Centro",
    subtitle: "São Paulo, SP - CEP 01234-567",
  },
  {
    icon: Phone,
    title: "Telefone",
    content: "(11) 99999-9999",
    subtitle: "WhatsApp disponível",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "contato@barbeariaexemplo.com",
    subtitle: "Respondemos em até 24h",
  },
  {
    icon: Clock,
    title: "Horário de Funcionamento",
    content: "Seg a Sáb: 9h às 20h",
    subtitle: "Domingo: Fechado",
  },
];

const ContactSection = () => {
  return (
    <section id="contato" className="section-padding">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Contato
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            Venha nos <span className="text-gradient">Visitar</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Estamos prontos para atendê-lo. Entre em contato ou venha nos conhecer!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-card border-border card-hover">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">{info.title}</h4>
                      <p className="text-foreground">{info.content}</p>
                      <p className="text-sm text-muted-foreground">{info.subtitle}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Google Maps Embed */}
          <div className="rounded-lg overflow-hidden border border-border h-[300px] lg:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975882519035!2d-46.65390692374419!3d-23.56114607879693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1702580000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Barbearia Exemplo"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
