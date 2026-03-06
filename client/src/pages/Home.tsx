import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Wrench, Wind, Droplet, MessageCircle, Instagram, MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";
import ProjectGallery from "@/components/ProjectGallery";
import FAQ from "@/components/FAQ";

/**
 * Design Philosophy: Industrial Minimalism
 * - Clean lines and geometric shapes reflecting technical precision
 * - Generous spacing for visual breathing room
 * - Focus on functionality with discrete elegance
 * - Clear hierarchy through typography and visual weight
 */

export default function Home() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310419663030558907/Z64VasJRm6CthezK7G28rQ/facundes-logo_daea8873.webp" 
              alt="Facundes Climatização Logo"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h1 className="text-lg font-bold text-primary">Facundes</h1>
              <p className="text-xs text-foreground/60">Climatização</p>
            </div>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#servicos" className="text-foreground hover:text-primary transition-colors">
              Serviços
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
            <a 
              href="https://wa.me/5565999553313"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  Climatização de <span className="text-primary">Precisão</span>
                </h2>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  Soluções profissionais em ar condicionado, instalação, higienização e manutenção para sua casa ou negócio.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/5565999553313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-blue-800 text-white px-8 py-6 text-base flex items-center gap-2 rounded-lg transition-colors justify-center"
                >
                  <MessageCircle className="w-5 h-5" />
                  Solicitar Serviço via WhatsApp
                </a>
                <Button variant="outline" className="border-2 border-primary text-primary hover:bg-primary/5 px-8 py-6 text-base">
                  Saiba Mais
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-8 border-t border-border">
                <div>
                  <p className="text-3xl font-bold text-primary">29+</p>
                  <p className="text-sm text-foreground/60">Projetos Realizados</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">22+</p>
                  <p className="text-sm text-foreground/60">Clientes Satisfeitos</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">5+</p>
                  <p className="text-sm text-foreground/60">Anos de Experiência</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-96 md:h-full">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663030558907/Z64VasJRm6CthezK7G28rQ/hero-ac-installation-jqUsLAAV43Z8sA9oYUQoh3.webp"
                alt="Instalação de ar condicionado profissional"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="h-1 bg-gradient-to-r from-primary via-primary to-transparent"></div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nossos Serviços
            </h3>
            <p className="text-lg text-foreground/70">
              Oferecemos soluções completas em climatização com profissionalismo e precisão técnica.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div
              className="bg-white p-8 rounded-lg shadow-md border-l-4 border-primary transition-all duration-300 hover:shadow-xl"
              onMouseEnter={() => setHoveredService(0)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-3">Instalação</h4>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Instalação profissional de sistemas de ar condicionado com garantia e suporte técnico completo.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                Saiba mais <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Service 2 */}
            <div
              className="bg-white p-8 rounded-lg shadow-md border-l-4 border-primary transition-all duration-300 hover:shadow-xl"
              onMouseEnter={() => setHoveredService(1)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Wrench className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-3">Manutenção</h4>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Serviços de manutenção preventiva e corretiva para garantir o funcionamento ideal do seu equipamento.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                Saiba mais <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Service 3 */}
            <div
              className="bg-white p-8 rounded-lg shadow-md border-l-4 border-primary transition-all duration-300 hover:shadow-xl"
              onMouseEnter={() => setHoveredService(2)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Droplet className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-3">Higienização</h4>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Limpeza profunda e higienização de sistemas de ar condicionado para melhor qualidade do ar.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                Saiba mais <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Additional Service Info */}
          <div className="mt-16 p-8 bg-white rounded-lg border-l-4 border-accent">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Wind className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-foreground mb-2">Recarga de Gás</h4>
                <p className="text-foreground/70">
                  Serviço de recarga de gás refrigerante com tecnologia moderna e equipamento de precisão.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent mt-20"></div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Por Que Nos Escolher?
            </h3>
            <p className="text-lg text-foreground/70">
              Somos referência em climatização profissional na região.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-2">Experiência Comprovada</h4>
                  <p className="text-foreground/70">Mais de 5 anos atuando no mercado de climatização com excelência.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-2">Técnicos Qualificados</h4>
                  <p className="text-foreground/70">Equipe treinada e certificada para todos os tipos de equipamentos.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wind className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-2">Equipamento Moderno</h4>
                  <p className="text-foreground/70">Utilizamos tecnologia de ponta para melhor precisão nos serviços.</p>
                </div>
              </div>
            </div>

            <div className="relative h-96">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663030558907/Z64VasJRm6CthezK7G28rQ/ac-maintenance-service-dFgJ86qFKxdY6H4ZcXuHcz.webp"
                alt="Técnico realizando manutenção"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="h-1 bg-gradient-to-r from-primary via-primary to-transparent mt-20"></div>
      </section>

      {/* Project Gallery Section */}
      <ProjectGallery />

      {/* FAQ Section */}
      <FAQ />

      {/* Contact Section */}
      <section id="contato" className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Entre em Contato
            </h3>
            <p className="text-lg text-foreground/70">
              Estamos prontos para atender suas necessidades de climatização.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* WhatsApp Card */}
            <a
              href="https://wa.me/5565999553313"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-8 rounded-lg shadow-md border-l-4 border-accent hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                <MessageCircle className="w-8 h-8 text-accent" />
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-3">WhatsApp</h4>
              <p className="text-foreground/70 mb-4">
                Envie uma mensagem direta para nosso time.
              </p>
              <p className="text-accent font-bold">+55 65 9955-3313</p>
            </a>

            {/* Instagram Card */}
            <a
              href="https://www.instagram.com/facundesclimatizacao?igsh=bjYxMHZ5Nm9rYXlm"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-8 rounded-lg shadow-md border-l-4 border-primary hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Instagram className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-3">Instagram</h4>
              <p className="text-foreground/70 mb-4">
                Acompanhe nossos trabalhos e dicas.
              </p>
              <p className="text-primary font-bold">@facundesclimatizacao</p>
            </a>

            {/* Phone Card */}
            <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-3">Telefone</h4>
              <p className="text-foreground/70 mb-4">
                Ligue para falar com nosso time.
              </p>
              <p className="text-primary font-bold">(65) 9955-3313</p>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="h-1 bg-gradient-to-r from-primary via-primary to-transparent mt-20"></div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310419663030558907/Z64VasJRm6CthezK7G28rQ/facundes-logo_daea8873.webp" 
                  alt="Facundes Logo"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-bold">Facundes</h3>
                  <p className="text-xs text-white/60">Climatização</p>
                </div>
              </div>
              <p className="text-white/70">Climatização profissional com precisão técnica.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Serviços</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#servicos" className="hover:text-white transition-colors">Instalação</a></li>
                <li><a href="#servicos" className="hover:text-white transition-colors">Manutenção</a></li>
                <li><a href="#servicos" className="hover:text-white transition-colors">Higienização</a></li>
                <li><a href="#servicos" className="hover:text-white transition-colors">Recarga de Gás</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+5565999553313" className="hover:text-white transition-colors">(65) 9955-3313</a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <a href="https://wa.me/5565999553313" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
                </li>
                <li className="flex items-center gap-2">
                  <Instagram className="w-4 h-4" />
                  <a href="https://www.instagram.com/facundesclimatizacao?igsh=bjYxMHZ5Nm9rYXlm" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Localização</h4>
              <div className="flex items-start gap-2 text-white/70">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <p>Mato Grosso, Brasil</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/60">
            <p>&copy; 2026 Facundes Climatização. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
