import logo1 from "@assets/stock_images/professional_busines_76de192f.jpg";
import logo2 from "@assets/stock_images/professional_busines_f5cea141.jpg";
import logo3 from "@assets/stock_images/professional_busines_b47b1f66.jpg";
import logo4 from "@assets/stock_images/professional_busines_01549793.jpg";
import logo5 from "@assets/stock_images/professional_busines_72834ccc.jpg";
import logo6 from "@assets/stock_images/professional_busines_03d18133.jpg";
import logo7 from "@assets/stock_images/professional_busines_0faefc63.jpg";

export default function ClientCarousel() {
  const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7];
  
  return (
    <section className="py-12 md:py-16 border-t border-b bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          Нам доверяют растущие компании
        </p>
        
        <div className="relative overflow-hidden">
          <div className="flex gap-8 md:gap-12 animate-scroll">
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-32 md:w-40 h-16 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
                data-testid={`client-logo-${i}`}
              >
                <img
                  src={logo}
                  alt={`Client ${i + 1}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
