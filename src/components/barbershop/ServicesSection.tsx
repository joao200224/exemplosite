import { Scissors, Sparkles, Crown, Gem } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Scissors,
    title: "Corte de Cabelo",
    description: "Corte tradicional ou moderno, com acabamento impecável e atenção aos detalhes.",
    price: "R$ 45",
    duration: "45 min",
  },
  {
    icon: Sparkles,
    title: "Barba",
    description: "Modelagem e aparagem de barba com navalha, toalha quente e produtos premium.",
    price: "R$ 35",
    duration: "30 min",
  },
  {
    icon: Crown,
    title: "Corte + Barba",
    description: "Combo completo com corte de cabelo e barba. O pacote mais popular da casa.",
    price: "R$ 70",
    duration: "1h 15min",
    popular: true,
  },
  {
    icon: Gem,
    title: "Serviço Premium",
    description: "Experiência VIP completa: corte, barba, hidratação, massagem e tratamento capilar.",
    price: "R$ 120",
    duration: "2h",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Nossos Serviços
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            O Melhor para <span className="text-gradient">Você</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Serviços de alta qualidade com profissionais experientes e produtos premium.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`bg-card border-border card-hover relative overflow-hidden ${
                service.popular ? "border-primary" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {service.popular && (
                <div className="absolute top-4 right-4">
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full">
                    Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 w-fit">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-display text-xl text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground text-sm">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-4">
                  <span className="text-3xl font-bold text-primary">{service.price}</span>
                  <span className="text-muted-foreground text-sm ml-2">/ {service.duration}</span>
                </div>
                <Button
                  asChild
                  variant={service.popular ? "default" : "outline"}
                  className={service.popular ? "bg-primary text-primary-foreground w-full" : "border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"}
                >
                  <a href="#agendamento">Agendar</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
