import { Award, Users, Clock, Heart } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Excelência",
    description: "Profissionais certificados e em constante atualização",
  },
  {
    icon: Users,
    title: "Atendimento",
    description: "Experiência personalizada para cada cliente",
  },
  {
    icon: Clock,
    title: "Pontualidade",
    description: "Respeitamos seu tempo com agendamentos precisos",
  },
  {
    icon: Heart,
    title: "Dedicação",
    description: "Paixão pelo que fazemos em cada detalhe",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative z-10 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1000&auto=format&fit=crop"
                alt="Interior da Barbearia Exemplo"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-48 h-48 border-2 border-primary rounded-lg z-0" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-lg z-0" />
          </div>

          {/* Content Side */}
          <div>
            <span className="text-primary text-sm font-medium tracking-widest uppercase">
              Sobre Nós
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
              Tradição e <span className="text-gradient">Modernidade</span>
            </h2>
            
            <p className="text-muted-foreground mb-4">
              A <strong className="text-foreground">Barbearia Exemplo</strong> nasceu da paixão pela arte da barbearia 
              clássica, combinada com as técnicas mais modernas do mercado. Há mais de 10 anos, 
              oferecemos uma experiência única em cuidados masculinos.
            </p>
            
            <p className="text-muted-foreground mb-8">
              Nosso ambiente foi cuidadosamente projetado para proporcionar conforto e relaxamento, 
              enquanto nossa equipe de profissionais altamente qualificados trabalha para garantir 
              que você saia sempre com a melhor aparência.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
