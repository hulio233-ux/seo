import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
        <h2 className="font-display font-semibold text-3xl md:text-4xl mb-4">
          Готовы повысить свою видимость?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Получите бесплатный SEO-аудит и узнайте, как мы можем помочь вашему бизнесу ранжироваться выше в Google, ChatGPT и не только.
        </p>
        <Button 
          size="lg" 
          className="gap-2"
          data-testid="button-book-call"
        >
          Забронировать вводный звонок
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </section>
  );
}
