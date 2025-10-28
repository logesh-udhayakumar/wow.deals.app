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
        className="text-foreground"
      >
        <path
          fill="currentColor"
          d="M16.9,13.28c-1.48-1.59-3.79-2.23-5.83-1.42c-2.38,0.95-4.43,3.15-4.63,5.65c-0.1,1.25,0.22,2.46,0.98,3.5 c0.94,1.29,2.43,2.08,4.03,2.08c1.32,0,2.59-0.5,3.6-1.46c1.23-1.16,1.88-2.67,2.01-4.29c0.2-2.39-0.96-4.59-2.16-6.06 M23.9,13.38c-0.89-6-5.59-10.6-11.4-10.6c-6.6,0-12,5.6-12,12.29c0,5.83,4.24,10.67,10.13,11.96v-2.09 c-4.47-1.17-7.73-5.23-7.73-9.87c0-5.54,4.22-10.09,9.6-10.09c4.81,0,8.74,4.03,9.49,9.1h-4.08c-0.23-1.46-1.12-2.9-2.58-3.79 c-1.39-0.85-3.05-0.93-4.52-0.28c-1.63,0.73-2.91,2.2-3.46,3.87c-0.03,0.08-0.06,0.17-0.08,0.25h12.33V13.38z"
        />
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
