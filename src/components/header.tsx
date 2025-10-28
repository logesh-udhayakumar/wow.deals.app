import { ShoppingBag } from 'lucide-react';

export function Header() {
  return (
    <header className="py-8 md:py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-4 mb-2">
          <ShoppingBag className="h-10 w-10 text-primary" />
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Wow Deals
          </h1>
        </div>
        <p className="text-lg text-muted-foreground">
          Your daily hub for the best product spotlights and deals.
        </p>
      </div>
    </header>
  );
}
