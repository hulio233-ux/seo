import { Twitter, Linkedin, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div className="md:col-span-1">
            <h3 className="font-display font-bold text-2xl bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent mb-4">
              SEOBoost
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              SEO-услуги будущего для поисковых систем и платформ ИИ.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-seo-audit">SEO-аудит</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-keyword-research">Исследование ключевых слов</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-local-seo">Локальное SEO</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-technical-seo">Техническое SEO</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-about">О нас</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-blog">Блог</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-careers">Карьера</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-contact">Контакты</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Связаться</h4>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-md bg-muted hover-elevate flex items-center justify-center transition-colors" data-testid="link-twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-md bg-muted hover-elevate flex items-center justify-center transition-colors" data-testid="link-linkedin">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-md bg-muted hover-elevate flex items-center justify-center transition-colors" data-testid="link-facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center md:flex md:justify-between md:text-left">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © 2024 SEOBoost. Все права защищены.
          </p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">Политика конфиденциальности</a>
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
