import { useEffect, useState, useRef } from "react";

export default function StatsCounter() {
  const [websitesCount, setWebsitesCount] = useState(0);
  const [trafficCount, setTrafficCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const websiteTarget = 500;
          const trafficTarget = 10;
          const duration = 2000;
          const steps = 60;
          const websiteIncrement = websiteTarget / steps;
          const trafficIncrement = trafficTarget / steps;
          
          let currentStep = 0;
          const interval = setInterval(() => {
            currentStep++;
            setWebsitesCount(Math.min(Math.floor(websiteIncrement * currentStep), websiteTarget));
            setTrafficCount(Math.min(Math.floor(trafficIncrement * currentStep), trafficTarget));
            
            if (currentStep >= steps) {
              clearInterval(interval);
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-gradient-to-br from-primary/5 to-chart-2/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-4">
            Стратегия, которая работает сегодня, завтра и когда ИИ переписывает правила.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Мы создаём SEO-стратегии, которые делают вас видимыми и остаются актуальными даже при эволюции поисковых систем и курировании веба инструментами ИИ.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 max-w-3xl mx-auto">
          <div className="text-center" data-testid="stat-websites">
            <div className="font-display font-bold text-5xl md:text-6xl bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent mb-2">
              {websitesCount}+
            </div>
            <p className="text-lg text-muted-foreground font-medium">Оптимизированных сайтов</p>
          </div>
          
          <div className="text-center" data-testid="stat-traffic">
            <div className="font-display font-bold text-5xl md:text-6xl bg-gradient-to-r from-chart-2 to-chart-3 bg-clip-text text-transparent mb-2">
              {trafficCount}М+
            </div>
            <p className="text-lg text-muted-foreground font-medium">Трафика сгенерировано</p>
          </div>
        </div>
      </div>
    </section>
  );
}
