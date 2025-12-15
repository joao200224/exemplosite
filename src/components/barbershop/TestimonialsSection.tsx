import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Carlos Silva",
    role: "Cliente há 3 anos",
    content: "Melhor barbearia da cidade! O atendimento é impecável e o resultado sempre supera as expectativas. Recomendo demais!",
    rating: 5,
    avatar: "CS",
  },
  {
    name: "Rafael Santos",
    role: "Cliente há 1 ano",
    content: "Ambiente top, profissionais muito qualificados. Sempre saio satisfeito. O combo corte + barba é sensacional!",
    rating: 5,
    avatar: "RS",
  },
  {
    name: "Lucas Oliveira",
    role: "Cliente há 2 anos",
    content: "Desde que descobri a Barbearia Exemplo, não troco por nada. Qualidade premium e preço justo. Nota 10!",
    rating: 5,
    avatar: "LO",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Depoimentos
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            O Que Dizem <span className="text-gradient">Nossos Clientes</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A satisfação dos nossos clientes é nossa maior conquista.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card border-border card-hover relative"
            >
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-primary/30 absolute top-4 right-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-semibold">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
