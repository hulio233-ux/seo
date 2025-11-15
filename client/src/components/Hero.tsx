import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import dashboard1 from "@assets/generated_images/SEO_Analytics_Dashboard_UI_c8197e97.png";
import dashboard2 from "@assets/generated_images/Traffic_Stats_Dashboard_Dark_4dc0e64d.png";
import dashboard3 from "@assets/generated_images/Google_Rankings_Interface_97e7b15a.png";
import dashboard4 from "@assets/generated_images/Content_Analytics_Dashboard_7387c6e1.png";
import dashboard5 from "@assets/generated_images/AI_SEO_Recommendations_UI_23714f85.png";
import dashboard6 from "@assets/generated_images/Technical_Audit_Dashboard_815fb925.png";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5 -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
              Будьте найдены{" "}
              <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                поисковыми системами
              </span>
              <br />
              и искусственным интеллектом.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Полностью управляемые SEO-услуги, которые помогут вам оставаться видимыми там, где это важно:{" "}
              <span className="font-semibold text-foreground">Google, ChatGPT и не только.</span>
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="gap-2"
                data-testid="button-book-audit"
              >
                Заказать бесплатный аудит
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                data-testid="button-view-services"
              >
                Смотреть услуги
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {[dashboard1, dashboard2, dashboard3, dashboard4, dashboard5, dashboard6].map((img, i) => (
                <div
                  key={i}
                  className="rounded-md overflow-hidden border bg-card shadow-sm hover-elevate transition-transform duration-300"
                  style={{
                    animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
                    animationDelay: `${i * 0.2}s`,
                  }}
                  data-testid={`dashboard-preview-${i}`}
                >
                  <img
                    src={img}
                    alt={`Dashboard preview ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}
