import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["Reliable", "Expert", "Fast", "Professional", "Trusted"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fill-opacity='0.1' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 30V20h2v10h22v2H8V20H6v10zm40 10V30h2v10h22v2H48V30h-2v10zM14 10V0h2v10h22v2H16V0h-2v10z'/%3E%3C/g%3E%3C/svg%3E')] animation-pulse" />
      </div>
      <div className="container mx-auto relative z-10">
        <div className="flex gap-8 py-20 lg:py-40 items-center justify-center flex-col">
          <div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 backdrop-blur-sm">
              <span className="text-yellow-400">★★★★★</span>
              <span className="text-sm font-bold text-white/90">4.9 Rated | 323 Google Reviews</span>
            </div>
          </div>
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-4xl tracking-tighter text-center font-bold">
              <span className="block text-white">Sebring's Most</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-black text-orange-500"
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
              <span className="block text-white">Plumber — Available 24/7</span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-white/70 max-w-2xl text-center mx-auto">
              Professional Residential & Commercial Plumbing for Sebring and all of Central Florida. 
              Licensed, Insured, and ready to solve your plumbing emergencies any time of day or night.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="gap-4 bg-orange-600 hover:bg-orange-700 text-white border-none shadow-lg shadow-orange-900/20" asChild>
              <a href="tel:+18639915702">
                Call Now: 863-991-5702 <PhoneCall className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" className="gap-4 bg-white text-navy hover:bg-white/90 border-none shadow-xl" asChild>
              <a href="#quote">
                Get a Free Quote <MoveRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
