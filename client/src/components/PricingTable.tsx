import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "План FlexiBoost",
    price: "$500+",
    period: "/мес",
    description: "Для бизнеса, которому нужна экспертная поддержка агентства без долгосрочных обязательств.",
    features: [
      "Выделенные SEO-специалисты с новейшими знаниями",
      "Выберите свой фокус: контент, техника, локальное или GEO",
      "SEO, согласованное с бизнес-целями и намерениями аудитории",
      "Прозрачная отчётность и постоянная оптимизация"
    ],
    cta: "Нанять SEO-агентство",
    note: "*без обязательного контракта",
    popular: false
  },
  {
    name: "План PartnerBoost",
    price: "$1500+",
    period: "/мес",
    description: "Для бизнеса, готового передать SEO на аутсорсинг штатным экспертам с гарантированными результатами.",
    features: [
      "Штатные SEO-эксперты, встроенные в вашу команду",
      "Всё-в-одном SEO и GEO-поддержка, адаптированная к вашей нише",
      "Дешевле, чем нанимать внутри компании",
      "Доступ к премиум-инструментам и стратегиям, оптимизированным ИИ",
      "Быстрая настройка и бесшовная интеграция"
    ],
    cta: "Передать SEO на аутсорсинг",
    note: "*минимальный контракт на 6 месяцев",
    popular: true
  },
  {
    name: "План LaunchBoost",
    price: "$1000+",
    period: "/мес",
    description: "Идеально для бизнеса, которому нужна разовая настройка SEO или быстрое улучшение производительности.",
    features: [
      "Гибкий вариант для краткосрочной или приоритетной работы",
      "Экспертная поддержка для аудитов, видимости в ИИ или запусков",
      "Чёткий объём, быстрая реализация, реальные результаты",
      "Включает аудиты, контент, ключевые слова и технические исправления"
    ],
    cta: "Получить разовое SEO",
    note: "*скидка 10% на следующий проект",
    popular: false
  }
];

export default function PricingTable() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-4">
            Наши SEO-решения и гибкие цены
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Мы предлагаем индивидуальные SEO-стратегии, созданные для сегодняшнего поиска и завтрашних платформ, управляемых ИИ. Никаких скрытых комиссий. Никаких долгосрочных контрактов. Только умная видимость там, где это важно.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`p-6 md:p-8 relative hover-elevate transition-all duration-300 ${
                plan.popular ? 'border-primary shadow-lg' : ''
              }`}
              data-testid={`pricing-card-${index}`}
            >
              {plan.popular && (
                <Badge 
                  className="absolute -top-3 left-1/2 -translate-x-1/2"
                  data-testid="popular-badge"
                >
                  Популярный выбор
                </Badge>
              )}
              
              <div className="mb-6">
                <h3 className="font-semibold text-2xl mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="font-display font-bold text-4xl">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex gap-3" data-testid={`feature-${index}-${i}`}>
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className="w-full mb-3"
                variant={plan.popular ? "default" : "outline"}
                data-testid={`button-cta-${index}`}
              >
                {plan.cta}
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">{plan.note}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
