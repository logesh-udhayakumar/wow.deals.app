import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

type ProductCardProps = {
  product: Product;
  className?: string;
};

const PlatformLogo = ({ platform }: { platform: Product['platform'] }) => {
  if (platform === 'Amazon') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="currentColor"
        className="text-primary"
      >
        <path d="M12.012 2.502c-5.25 0-9.51 3.393-9.51 7.572 0 2.217.96 4.22 2.532 5.567l.302-1.548c-.684-.6-1.122-1.395-1.122-2.31 0-2.43 2.52-4.416 5.61-4.416 3.12 0 5.64 2.016 5.64 4.416 0 .915-.468 1.74-1.152 2.34l.3 1.548c1.572-1.347 2.568-3.35 2.568-5.597C21.521 5.895 17.261 2.5 12.011 2.502zm5.783 13.623c-.27.51-.552.93-.815 1.32-.828 1.248-1.932 2.4-3.876 2.4-1.974 0-2.916-1.14-3.792-2.388-.3-.42-.588-.87-.816-1.332-2.88 2.05-4.63 4.547-4.63 4.547.456.635 1.116 1.152 1.908 1.488 2.196.936 4.968.516 6.996-1.008.216-.168.42-.36.6-.576.012.012.024.024.036.036 1.956 1.404 4.5 1.668 6.78 1.056.816-.228 1.548-.636 2.148-1.2.012-.012-1.74-2.58-4.74-4.836z"/>
      </svg>
    );
  }
  if (platform === 'Flipkart') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      >
        <path d="M4 12l8-8 8 8-8 8-8-8z" />
        <path d="M12 22v-2" />
        <path d="M12 4V2" />
        <path d="M22 12h-2" />
        <path d="M4 12H2" />
      </svg>
    );
  }
  return <Globe className="h-6 w-6 text-muted-foreground" />;
};

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Card className={cn('overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300', className)}>
      <CardHeader className="p-0">
        <Image
          src={product.imageUrl}
          alt={product.title}
          width={600}
          height={400}
          className="w-full h-48 object-cover"
          data-ai-hint={product.imageHint}
        />
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-xl font-bold leading-tight tracking-tight text-foreground">
            {product.title}
          </CardTitle>
          <PlatformLogo platform={product.platform} />
        </div>
        <p className="text-muted-foreground text-sm mb-4 h-20 overflow-hidden">{product.description}</p>
        <p className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 bg-gray-50 dark:bg-gray-800">
        <Button asChild className="w-full">
          <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
            View on {product.platform}
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
