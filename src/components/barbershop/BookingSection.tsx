import { useState } from "react";
import { Calendar, Clock, User, Scissors, Send } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const WHATSAPP_NUMBER = "555391297006";

const services = [
  { id: "corte", name: "Corte", price: "R$ 45" },
  { id: "barba", name: "Barba", price: "R$ 35" },
  { id: "combo", name: "Corte + Barba", price: "R$ 70" },
];

const BookingSection = () => {
  const [nome, setNome] = useState("");
  const [servico, setServico] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Validação
    if (!nome.trim()) {
      e.preventDefault();
      toast.error("Por favor, preencha seu nome");
      return;
    }
    if (!servico) {
      e.preventDefault();
      toast.error("Por favor, selecione um serviço");
      return;
    }
    if (!data) {
      e.preventDefault();
      toast.error("Por favor, selecione uma data");
      return;
    }
    if (!hora) {
      e.preventDefault();
      toast.error("Por favor, selecione um horário");
      return;
    }

    // Formatar data para exibição
    const dataFormatada = new Date(data + "T12:00:00").toLocaleDateString("pt-BR");

    // Montar mensagem para WhatsApp
    const msg = `Novo agendamento - Barbearia Exemplo

👤 Nome: ${nome}
💈 Serviço: ${servico}
📅 Data: ${dataFormatada}
⏰ Horário: ${hora}`;

    // Definir href do link
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    e.currentTarget.href = link;

    toast.success("Redirecionando para o WhatsApp...");
  };

  // Data mínima: amanhã
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  return (
    <section id="agendamento" className="section-padding">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Agendamento Online
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            Reserve seu <span className="text-gradient">Horário</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Preencha o formulário abaixo e agende pelo WhatsApp
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="font-display text-xl text-foreground flex items-center gap-2">
                <Scissors className="h-5 w-5 text-primary" />
                Agendar Horário
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                {/* Nome */}
                <div className="space-y-2">
                  <Label htmlFor="nome" className="text-foreground flex items-center gap-2">
                    <User className="h-4 w-4 text-primary" />
                    Seu Nome
                  </Label>
                  <Input
                    id="nome"
                    type="text"
                    placeholder="Digite seu nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                    required
                  />
                </div>

                {/* Serviço */}
                <div className="space-y-2">
                  <Label htmlFor="servico" className="text-foreground flex items-center gap-2">
                    <Scissors className="h-4 w-4 text-primary" />
                    Serviço
                  </Label>
                  <Select value={servico} onValueChange={setServico} required>
                    <SelectTrigger className="bg-secondary border-border text-foreground">
                      <SelectValue placeholder="Selecione o serviço" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {services.map((service) => (
                        <SelectItem
                          key={service.id}
                          value={service.name}
                          className="text-foreground hover:bg-primary/20"
                        >
                          {service.name} - {service.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Data */}
                <div className="space-y-2">
                  <Label htmlFor="data" className="text-foreground flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    Data
                  </Label>
                  <Input
                    id="data"
                    type="date"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                    min={getMinDate()}
                    className="bg-secondary border-border text-foreground"
                    required
                  />
                </div>

                {/* Horário */}
                <div className="space-y-2">
                  <Label htmlFor="hora" className="text-foreground flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    Horário
                  </Label>
                  <Input
                    id="hora"
                    type="time"
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                    className="bg-secondary border-border text-foreground"
                    required
                  />
                </div>

                {/* Link de Envio */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClick}
                  className="w-full bg-[#25D366] hover:bg-[#20BA5C] text-white font-semibold py-3 rounded-md flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Agendar pelo WhatsApp
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
