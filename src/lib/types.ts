export type Product = {
  id: string;
  title: string;
  description: string;
  affiliateLink: string;
  imageUrl: string;
  imageHint: string;
  category: 'Tech' | 'Home' | 'Fitness';
  price: number;
};

export type Category = 'All' | 'Tech' | 'Home' | 'Fitness';
