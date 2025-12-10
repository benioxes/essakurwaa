import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Check, CreditCard, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import tokenImage from "@assets/generated_images/cyberpunk_digital_token.png";
import { initialTokens } from "@/lib/tokens";

export default function Home() {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [open, setOpen] = useState(false);
  const [availableTokens, setAvailableTokens] = useState<string[]>(initialTokens);

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setOpen(false);

      if (availableTokens.length === 0) {
         toast({
          title: "Brak dostępnych tokenów!",
          description: "Przepraszamy, wszystkie tokeny zostały wyprzedane.",
          variant: "destructive",
        });
        return;
      }

      // Select a random token and remove it from the pool
      const randomIndex = Math.floor(Math.random() * availableTokens.length);
      const selectedToken = availableTokens[randomIndex];
      const newTokens = availableTokens.filter((_, index) => index !== randomIndex);
      setAvailableTokens(newTokens);

      toast({
        title: "Płatność zakończona sukcesem!",
        description: `Twój token: ${selectedToken} został wysłany na adres email.`,
        duration: 8000,
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <main className="w-full max-w-md mx-auto space-y-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border border-white/10 text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            System Online
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight glow-text text-white">
            TOKEN DO<span className="text-primary"> GENERATORA</span>
          </h1>
          <p className="text-muted-foreground font-mono text-sm">
            Jednorazowy token dostępu v4.0
          </p>
        </div>

        {/* Product Card */}
        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-b from-primary to-secondary rounded-2xl opacity-75 blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-card border border-white/10 rounded-xl p-6 glow-box">
            
            {/* Image Container */}
            <div className="relative aspect-square w-full max-w-[280px] mx-auto mb-8">
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-full h-full flex items-center justify-center"
              >
                <img 
                  src={tokenImage} 
                  alt="Generator Token" 
                  className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,240,255,0.3)]"
                />
              </motion.div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div className="flex items-end justify-between border-b border-white/10 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">Access Token</h2>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono mt-1">
                    <Shield className="w-3 h-3" />
                    <span>SECURE HASH-256</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-white">20.00</span>
                  <span className="text-sm text-muted-foreground ml-1">PLN</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary" />
                  <span>Klucz jednorazowego użytku</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary" />
                  <span>Natychmiastowa wysyłka na email</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary" />
                  <span>Dostęp do wersji Premium</span>
                </div>
              </div>

              {/* Purchase Action */}
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90 text-black shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transition-all duration-300">
                    <Zap className="w-5 h-5 mr-2 fill-black" />
                    KUP TERAZ
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-card border-white/10 text-foreground">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Zrealizuj płatność</DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                      Bezpieczna transakcja szyfrowana SSL.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handlePurchase} className="space-y-6 mt-4">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Adres Email (do wysyłki kodu)</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="twoj@email.com" 
                          required 
                          className="bg-black/20 border-white/10 focus:border-primary/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Metoda płatności</Label>
                        <RadioGroup defaultValue="blik" className="grid grid-cols-2 gap-4">
                          <div>
                            <RadioGroupItem value="blik" id="blik" className="peer sr-only" />
                            <Label
                              htmlFor="blik"
                              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                            >
                              <Zap className="mb-3 h-6 w-6 text-orange-500" />
                              BLIK
                            </Label>
                          </div>
                          <div>
                            <RadioGroupItem value="card" id="card" className="peer sr-only" />
                            <Label
                              htmlFor="card"
                              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                            >
                              <CreditCard className="mb-3 h-6 w-6 text-primary" />
                              Karta
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-primary text-black font-bold hover:bg-primary/90"
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Przetwarzanie..." : "Zapłać 20.00 PLN"}
                    </Button>

                    <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                      <Lock className="w-3 h-3" />
                      Płatności obsługiwane przez SecurePay
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-muted-foreground/50 font-mono">
          <p>&copy; 2025 mamba</p>
        </footer>

      </main>
    </div>
  );
}
