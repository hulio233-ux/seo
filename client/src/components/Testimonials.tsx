import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    quote: "SEOBoost преобразил наш сайт по бухгалтерии и финансам! Их экспертиза в SEO значительно улучшила наши рейтинги и пользовательский опыт. Теперь мы привлекаем больше квалифицированных лидов и видим заметный рост вовлечённости.",
    author: "Никита С.",
    role: "Генеральный директор",
    rating: 5
  },
  {
    quote: "SEOBoost — мой скрытый козырь для увеличения онлайн-лидов. Их экспертиза сыграла ключевую роль в повышении онлайн-видимости различных бизнесов, которые мы запустили. Я настоятельно рекомендую их за профессиональные SEO-услуги!",
    author: "Фёдор Т.",
    role: "Основатель и CEO",
    rating: 5
  },
  {
    quote: "Работать с SEOBoost пару лет было удовольствием. Преданность и экспертиза их команды постоянно приносили результаты, превосходящие наши ожидания. Они действительно понимают современное SEO.",
    author: "Сара М.",
    role: "Директор по маркетингу",
    rating: 5
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-chart-2/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-4">
            Как мы помогаем бизнесу расти
            <br />
            <span className="text-muted-foreground">в поиске и за его пределами.</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Card className="p-8 md:p-12" data-testid={`testimonial-${current}`}>
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" data-testid={`star-${i}`} />
                ))}
              </div>
              
              <blockquote className="text-lg md:text-xl text-center mb-8 leading-relaxed">
                "{testimonials[current].quote}"
              </blockquote>
              
              <div className="text-center">
                <p className="font-semibold text-lg">{testimonials[current].author}</p>
                <p className="text-muted-foreground">{testimonials[current].role}</p>
              </div>
            </Card>

            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                data-testid="button-prev"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === current ? 'bg-primary w-8' : 'bg-muted-foreground/30'
                    }`}
                    onClick={() => setCurrent(i)}
                    data-testid={`dot-${i}`}
                  />
                ))}
              </div>
              
              <Button
                variant="outline"
                size="icon"
                onClick={next}
                data-testid="button-next"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
