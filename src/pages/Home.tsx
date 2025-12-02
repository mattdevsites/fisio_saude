import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-physio.jpg";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Movimento é vida
              <span className="block text-primary">recupere sua melhor versão</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Dra. Fernanda Silva, Fisioterapeuta
            </p>
            
            <p className="text-lg text-muted-foreground mb-8">
              CREFITO-3/123456-F | Especialista em Reabilitação Ortopédica e Esportiva
            </p>
            
            <Button
              size="lg"
              onClick={() => navigate("/services")}
              className="bg-gradient-primary hover:opacity-90 text-lg px-8 py-6 shadow-hover group"
            >
              Conheça Nossos Serviços
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Por que escolher a FisioSaúde?</h2>
            <p className="text-xl text-muted-foreground">
              Excelência no cuidado e tratamento personalizado
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Atendimento Personalizado",
                description: "Cada paciente recebe um plano de tratamento único, desenvolvido especificamente para suas necessidades.",
              },
              {
                title: "Técnicas Avançadas",
                description: "Utilizamos as mais modernas técnicas de fisioterapia baseadas em evidências científicas.",
              },
              {
                title: "Resultados Comprovados",
                description: "Nosso compromisso é com sua recuperação completa e retorno às atividades que você ama.",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-background border border-border shadow-soft hover:shadow-hover transition-smooth animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Pronto para começar sua jornada de recuperação?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Agende uma avaliação e descubra como podemos ajudá-lo a alcançar seus objetivos.
          </p>
          <Button
            size="lg"
            onClick={() => navigate("/contact")}
            className="bg-gradient-primary hover:opacity-90 text-lg px-8 py-6 shadow-hover"
          >
            Agendar Consulta
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
