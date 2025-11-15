import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    title: "Мы мыслим за пределами поисковой строки.",
    description: "Традиционное SEO имеет свои ограничения. Поэтому мы выходим за рамки обычных приёмов, создавая контент, который не только ранжируется, но и подхватывается инструментами ИИ, такими как ChatGPT и Google SGE.",
    icon: "🔍"
  },
  {
    title: "Мы делаем всю грязную работу. Техника, контент и теперь ИИ.",
    description: "SEO — это не только модные словечки и обратные ссылки. Это аудиты, оптимизация и опережение на шаг того, как поисковые системы и инструменты ИИ подают контент. От глубокого технического исправления до шлифовки ваших элементов для людей и машин — мы справляемся с рутиной, чтобы вы могли сосредоточиться на развитии бизнеса.",
    icon: "⚙️"
  },
  {
    title: "Мы сочетаем креативность с кодом и теперь с промптами.",
    description: "Да, мы знаем алгоритмы. Но мы также знаем, как говорить с людьми и моделями ИИ, которые читают ваш контент. Это не просто галочки в списке — это сторителлинг, подкреплённый данными, креативностью и глубоким пониманием того, как поисковые системы и генеративный ИИ решают, что показывать. Результат? SEO, которое ощущается личным, работает как машина и опережает тренды.",
    icon: "✨"
  },
  {
    title: "Мы оптимизируем для людей и технологий, которые их соединяют.",
    description: "За каждым поиском стоит человек, ищущий ответы. Именно для него мы пишем. Но мы также знаем, что генеративный ИИ и поисковые системы теперь посредники, поэтому мы создаём стратегии, которые резонируют с обоими. Потому что когда ваш контент решает реальные проблемы и находится инструментами, которым люди доверяют, ваш бренд становится незабываемым.",
    icon: "🎯"
  }
];

export default function FeatureCards() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-4">
            SEO, которое работает для Google и генеративного ИИ.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Забудьте о переспаме ключевыми словами. Современное SEO — это создание контента, который поисковые системы и инструменты ИИ понимают, любят и рекомендуют.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 md:p-8 hover-elevate cursor-pointer transition-all duration-300"
              onClick={() => setExpanded(expanded === index ? null : index)}
              data-testid={`feature-card-${index}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl" data-testid={`feature-icon-${index}`}>{feature.icon}</span>
                    <h3 className="font-semibold text-xl">{feature.title}</h3>
                  </div>
                  
                  <div
                    className="overflow-hidden transition-all duration-300"
                    style={{
                      maxHeight: expanded === index ? '500px' : '0px',
                      opacity: expanded === index ? 1 : 0,
                    }}
                  >
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
                
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                    expanded === index ? 'rotate-180' : ''
                  }`}
                  data-testid={`feature-chevron-${index}`}
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
