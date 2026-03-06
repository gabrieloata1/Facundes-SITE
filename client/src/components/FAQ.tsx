import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "Com que frequência devo fazer manutenção no ar condicionado?",
    answer: "Recomendamos realizar manutenção preventiva a cada 6 meses para garantir o funcionamento ideal do equipamento e prolongar sua vida útil. Em casos de uso intenso, pode ser necessário aumentar a frequência."
  },
  {
    id: 2,
    question: "Qual é o tempo médio de instalação?",
    answer: "O tempo de instalação varia conforme o tipo de equipamento e a complexidade do projeto. Em média, uma instalação residencial leva entre 4 a 8 horas. Nossos técnicos fornecerão um cronograma específico durante o orçamento."
  },
  {
    id: 3,
    question: "Vocês trabalham com todos os modelos de ar condicionado?",
    answer: "Sim! Trabalhamos com praticamente todos os modelos e marcas de ar condicionado disponíveis no mercado. Possuímos experiência com equipamentos residenciais, comerciais e industriais."
  },
  {
    id: 4,
    question: "Qual é o custo de uma recarga de gás?",
    answer: "O custo da recarga de gás varia conforme o tipo de refrigerante necessário e a quantidade. Recomendamos solicitar um orçamento específico para seu equipamento. Oferecemos preços competitivos e transparentes."
  },
  {
    id: 5,
    question: "Vocês oferecem garantia nos serviços?",
    answer: "Sim! Todos os nossos serviços incluem garantia. A instalação possui garantia de 12 meses, e os serviços de manutenção e higienização possuem garantia de 30 dias."
  },
  {
    id: 6,
    question: "Como faço para solicitar um orçamento?",
    answer: "Você pode solicitar um orçamento através do WhatsApp, telefone ou visitando nosso local. Nossos técnicos farão uma análise do seu equipamento e fornecerão um orçamento sem compromisso."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Perguntas Frequentes
          </h3>
          <p className="text-lg text-foreground/70">
            Respostas para as dúvidas mais comuns sobre nossos serviços.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl space-y-4">
          {faqItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-border overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full px-8 py-6 flex items-center justify-between hover:bg-secondary transition-colors text-left"
              >
                <h4 className="text-lg font-bold text-foreground pr-4">
                  {item.question}
                </h4>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openId === item.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openId === item.id && (
                <div className="px-8 py-6 bg-secondary border-t border-border">
                  <p className="text-foreground/70 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Divider Line */}
      <div className="h-1 bg-gradient-to-r from-primary via-primary to-transparent mt-20"></div>
    </section>
  );
}
