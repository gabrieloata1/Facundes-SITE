import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Instalação Residencial",
    description: "Sistema de ar condicionado split instalado em residência moderna",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030558907/Z64VasJRm6CthezK7G28rQ/hero-ac-installation-jqUsLAAV43Z8sA9oYUQoh3.webp"
  },
  {
    id: 2,
    title: "Manutenção Profissional",
    description: "Serviço de manutenção preventiva em sistema comercial",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030558907/Z64VasJRm6CthezK7G28rQ/ac-maintenance-service-dFgJ86qFKxdY6H4ZcXuHcz.webp"
  },
  {
    id: 3,
    title: "Sistema Completo",
    description: "Instalação de sistema de climatização completo com unidade externa",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030558907/Z64VasJRm6CthezK7G28rQ/modern-ac-system-CordNALjdStzndqpmLKNCT.webp"
  }
];

export default function ProjectGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projects.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === projects.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentProject = projects[currentIndex];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Galeria de Projetos
          </h3>
          <p className="text-lg text-foreground/70">
            Conheça alguns dos nossos trabalhos realizados com excelência.
          </p>
        </div>

        {/* Gallery Carousel */}
        <div className="relative">
          <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-lg">
            <img
              src={currentProject.image}
              alt={currentProject.title}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            
            {/* Project Info */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h4 className="text-3xl font-bold mb-2">{currentProject.title}</h4>
              <p className="text-lg text-white/90">{currentProject.description}</p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-foreground p-3 rounded-full transition-colors"
            aria-label="Projeto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-foreground p-3 rounded-full transition-colors"
            aria-label="Próximo projeto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-border"
                }`}
                aria-label={`Ir para projeto ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Divider Line */}
      <div className="h-1 bg-gradient-to-r from-primary via-primary to-transparent mt-20"></div>
    </section>
  );
}
