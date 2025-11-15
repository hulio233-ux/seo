import { Card } from "@/components/ui/card";
import { Search, BarChart3, MapPin, Settings, Rocket, Briefcase } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Аудит вашего SEO от сайта до SGE",
    description: "Мы проведём аудит вашего SEO, чтобы увидеть, что работает, что нет и где вы можете повысить видимость — в поисковых системах и на платформах, управляемых ИИ."
  },
  {
    icon: BarChart3,
    title: "Откройте для себя ключевые слова и намерения, которые важны",
    description: "Умное исследование ключевых слов встречается с намерением пользователя. Мы найдём то, что ищет ваша аудитория в Google и в таких инструментах, как ChatGPT."
  },
  {
    icon: Settings,
    title: "Отслеживайте, настраивайте и процветайте",
    description: "SEO — это не «настроил и забыл». Мы отслеживаем, адаптируем и развиваем ваш контент, чтобы опережать изменения в поиске и ИИ."
  },
  {
    icon: MapPin,
    title: "Усильте своё локальное присутствие",
    description: "Хотите доминировать локально? Мы поможем вашему бизнесу появляться в нужных местах в локальном поиске и инструментах обнаружения на основе ИИ."
  },
  {
    icon: Rocket,
    title: "Исправьте технические проблемы, которые вас сдерживают",
    description: "От скорости страницы до мобильных исправлений — мы проводим полные аудиты, чтобы устранить технические проблемы, которые могут ограничивать ваши рейтинги или видимость в ИИ."
  },
  {
    icon: Briefcase,
    title: "Специализированная поддержка для конкурентных отраслей",
    description: "В ИИ, электронной коммерции, финтехе или других быстро развивающихся областях? Мы адаптируем стратегии, чтобы помочь вам ранжироваться и оставаться видимыми, когда ставки высоки."
  }
];

export default function ServicesGrid() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-4">
            SEO будущего, созданное для вашего бизнеса
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            От стартапов до масштабирующихся компаний — мы не просто следуем лучшим практикам, мы настраиваем вас на победу в мире, где сталкиваются ИИ, голосовой поиск и традиционный поиск.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 md:p-8 hover-elevate transition-all duration-300"
                data-testid={`service-card-${index}`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" data-testid={`service-icon-${index}`} />
                </div>
                <h3 className="font-semibold text-xl mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            С нами дело не только в улучшении рейтингов — это помощь вашему бизнесу связаться с людьми, которые важнее всего.
          </p>
        </div>
      </div>
    </section>
  );
}
