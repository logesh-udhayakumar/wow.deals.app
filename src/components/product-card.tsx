import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

const PlatformLogo = ({ platform }: { platform: Product['platform'] }) => {
  if (platform === 'Amazon') { 
    return <Image src="/amazon.svg" alt="Amazon Logo" width={24} height={24} />;
  }
  if (platform === 'Flipkart') {
    return <Image src="/flipkart.svg" alt="Flipkart Logo" width={24} height={24} />;
  }
  return <Globe className="h-6 w-6 text-muted-foreground" />;
};

type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(product.price);

  return (
    <Card className={cn('overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105', className)}>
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
        <div className="flex items-start justify-between mb-2">
          <CardTitle className="text-xl font-bold leading-tight tracking-tight text-foreground pr-4">
            {product.title}
          </CardTitle>
          <div className="flex-shrink-0">
            <PlatformLogo platform={product.platform} />
          </div>
        </div>
        <p className="text-muted-foreground text-sm mb-4 h-20 overflow-hidden">{product.description}</p>
        <p className="text-2xl font-bold text-primary">{formattedPrice}</p>
      </CardContent>
      <CardFooter className="p-4 bg-gray-50 dark:bg-gray-800">
        <Button asChild className="w-full">
          <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
            Buy now
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
