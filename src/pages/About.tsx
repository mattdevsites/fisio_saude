import { Award, BookOpen, GraduationCap, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import physiotherapistImg from "@/assets/physiotherapist.jpg";

const About = () => {
  const qualifications = [
    {
      icon: GraduationCap,
      title: "Formação",
      description: "Graduação em Fisioterapia pela Universidade Federal - 2015",
    },
    {
      icon: Award,
      title: "Especializações",
      description: "Pós-graduação em Fisioterapia Ortopédica e Esportiva - 2017",
    },
    {
      icon: BookOpen,
      title: "Certificações",
      description: "Pilates Clínico, Liberação Miofascial, Bandagem Funcional",
    },
    {
      icon: Heart,
      title: "Experiência",
      description: "Mais de 8 anos atendendo atletas e pacientes ortopédicos",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">Sobre o Fisioterapeuta</h1>
          <p className="text-xl text-muted-foreground">
            Conheça o profissional dedicado à sua recuperação
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Image */}
          <div className="animate-slide-up">
            <div className="relative rounded-2xl overflow-hidden shadow-hover">
              <img
                src={physiotherapistImg}
                alt="Dr. Fernando Silva"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold mb-2">Dra. Fernanda Silva</h2>
              <p className="text-xl text-primary">CREFITO-3/123456-F</p>
            </div>

            <div className="prose prose-lg">
              <p className="text-muted-foreground">
                Fisioterapeuta formado com paixão por ajudar pessoas a recuperarem sua qualidade 
                de vida através do movimento. Especializado em reabilitação ortopédica e esportiva, 
                trabalho com uma abordagem baseada em evidências científicas e centrada no paciente.
              </p>
              
              <p className="text-muted-foreground">
                Minha filosofia é simples: cada paciente é único e merece um tratamento 
                personalizado que respeite suas necessidades, objetivos e limitações. Utilizo 
                técnicas avançadas de fisioterapia manual, exercícios terapêuticos e recursos 
                modernos para proporcionar os melhores resultados.
              </p>

              <p className="text-muted-foreground">
                Ao longo da minha carreira, tive o privilégio de atender desde atletas de alto 
                rendimento até pacientes em recuperação pós-operatória, sempre com o mesmo 
                compromisso: devolver a você a capacidade de se mover sem dor e com confiança.
              </p>
            </div>
          </div>
        </div>

        {/* Qualifications Grid */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-12">Qualificações</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualifications.map((qual, index) => {
              const Icon = qual.icon;
              return (
                <Card
                  key={index}
                  className="text-center hover:shadow-hover transition-smooth animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="w-16 h-16 rounded-full bg-gradient-primary mx-auto mb-4 flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">{qual.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{qual.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Philosophy */}
        <div className="mt-20 bg-gradient-hero rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-6">Minha Filosofia</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            "Acredito que a fisioterapia vai além da técnica — é sobre construir uma relação 
            de confiança, entender as necessidades individuais de cada paciente e trabalhar 
            juntos em direção aos seus objetivos. Movimento é vida, e meu compromisso é 
            ajudá-lo a viver plenamente."
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
