import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

// Import images
import orthopedicImg from "@/assets/orthopedic.jpg";
import sportsImg from "@/assets/sports.jpg";
import postsurgeryImg from "@/assets/postsurgery.jpg";
import myofascialImg from "@/assets/myofascial.jpg";
import pilatesImg from "@/assets/pilates.jpg";
import assessmentImg from "@/assets/assessment.jpg";

interface Service {
  id: number;
  name: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  duration: string;
  icon: string;
  image: string;
}

const imageMap: { [key: string]: string } = {
  orthopedic: orthopedicImg,
  sports: sportsImg,
  postsurgery: postsurgeryImg,
  myofascial: myofascialImg,
  pilates: pilatesImg,
  assessment: assessmentImg,
};

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    // Simulate loading from JSON
    const loadServices = async () => {
      try {
        const response = await fetch("/services.json");
        const data = await response.json();
        
        // Simulate network delay
        setTimeout(() => {
          setServices(data);
          setLoading(false);
          toast.success("Serviços carregados com sucesso!");
        }, 800);
      } catch (error) {
        console.error("Error loading services:", error);
        toast.error("Erro ao carregar serviços");
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">Carregando serviços...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">Nossos Serviços</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tratamentos especializados para sua recuperação e bem-estar
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.id}
              className="cursor-pointer hover:shadow-hover transition-smooth group animate-slide-up overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedService(service)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={imageMap[service.image]}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              
              <CardHeader>
                <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                  {service.name}
                </CardTitle>
                <CardDescription className="text-base">
                  {service.shortDescription}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <Badge variant="secondary" className="text-sm">
                  {service.duration}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedService && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl mb-2">{selectedService.name}</DialogTitle>
                <DialogDescription className="text-base">
                  {selectedService.fullDescription}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-6">
                {/* Image */}
                <div className="rounded-lg overflow-hidden">
                  <img
                    src={imageMap[selectedService.image]}
                    alt={selectedService.name}
                    className="w-full h-64 object-cover"
                  />
                </div>

                {/* Benefits */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Benefícios:</h3>
                  <ul className="space-y-2">
                    {selectedService.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Duration */}
                <div className="bg-muted rounded-lg p-4">
                  <p className="font-semibold">Duração e Frequência:</p>
                  <p className="text-muted-foreground">{selectedService.duration}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Services;
