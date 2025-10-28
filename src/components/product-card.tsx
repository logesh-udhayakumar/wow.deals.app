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
      <svg className="w-16 h-8" viewBox="0 0 1024 382" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M783.5 381.5C873.5 381.5 984.5 310.5 984.5 197C984.5 83.5 859.5 0.5 783.5 0.5C709.5 0.5 600.5 76.5 600.5 194.5C600.5 292.5 706.5 381.5 783.5 381.5Z" fill="#FF9900"/>
        <path d="M961.325 241.936C950.482 301.696 905.143 340.692 847.433 340.692C785.129 340.692 732.062 297.085 725.137 232.09H971.054L981.82 173.111H715.393C713.444 153.618 712.42 133.435 712.42 112.56C712.42 101.996 712.982 91.5756 713.931 81.371H989.54L1000.31 22.3912H689.585C719.574 8.65108 755.85 -0.00012207 794.673 -0.00012207C892.413 -0.00012207 971.267 62.1611 987.218 153.273L997.772 212.252H725.21C728.875 221.052 733.321 229.442 738.47 237.354L961.325 241.936Z" fill="url(#paint0_linear_1_2)"/>
        <path d="M228.3 226.3L166.3 273.8L106.8 226.3H228.3Z" fill="#232F3E"/>
        <path d="M0 2.19116H61.5L145.5 161.191L229.5 2.19116H291L179.3 213.191V349.691H115.3V213.191L0 2.19116Z" fill="#232F3E"/>
        <path d="M309.8 2.19116H428.3V63.6912H372.8V143.191H422.3V203.191H372.8V288.191H428.3V349.691H309.8V2.19116Z" fill="#232F3E"/>
        <path d="M574.4 350.191C635.9 350.191 678.4 304.691 678.4 235.191V2.19116H615.4V236.191C615.4 269.191 594.4 288.691 568.4 288.691C542.4 288.691 523.4 269.191 523.4 236.191V2.19116H460.4V235.191C460.4 304.691 502.9 350.191 574.4 350.191Z" fill="#232F3E"/>
        <defs>
        <linearGradient id="paint0_linear_1_2" x1="850.312" y1="170.346" x2="862.624" y2="340.692" gradientUnits="userSpaceOnUse">
        <stop stop-color="#232F3E"/>
        <stop offset="1" stop-color="#131A22"/>
        </linearGradient>
        </defs>
      </svg>
    )
  }
  if (platform === 'Flipkart') {
    return (
      <svg className="w-16 h-8" viewBox="0 0 100 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.38 27.24H99.62V0.76H0.38V27.24Z" fill="#2874F0"/>
        <path d="M37.66 12.3C37.66 12.3 38.62 10.98 40.7 10.98C42.7 10.98 43.5 12.3 43.5 12.3L44.02 13.5H37.18L37.66 12.3Z" fill="#FEE500"/>
        <path d="M25.34 22.5H11.3V5.5H25.34C28.14 5.5 30.38 7.74 30.38 10.54V17.46C30.38 20.26 28.14 22.5 25.34 22.5ZM15.46 18.3H24.5C25.3 18.3 26.22 17.5 26.22 16.62V11.38C26.22 10.5 25.3 9.7 24.5 9.7H15.46V18.3Z" fill="white"/>
        <path d="M48.22 22.5H34.18V5.5H48.22C51.02 5.5 53.26 7.74 53.26 10.54V17.46C53.26 20.26 51.02 22.5 48.22 22.5ZM38.34 18.3H47.38C48.18 18.3 49.1 17.5 49.1 16.62V11.38C49.1 10.5 48.18 9.7 47.38 9.7H38.34V18.3Z" fill="white"/>
      </svg>
    )
  }
  return <Globe className="h-6 w-6 text-muted-foreground" />;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  return (
    <Card className={cn('flex flex-col overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl', className)}>
      <CardHeader className="p-0">
        <div className="relative aspect-video w-full">
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            className="object-cover"
            data-ai-hint={product.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="flex justify-between items-start">
          <CardTitle className="mb-2 text-lg font-semibold leading-tight pr-2">{product.title}</CardTitle>
          <PlatformLogo platform={product.platform} />
        </div>
        <p className="text-2xl font-bold text-primary">{formatPrice(product.price)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full text-base font-bold">
          <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
          Buy Now
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
