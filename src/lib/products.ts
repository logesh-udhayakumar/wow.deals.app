import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  if (!image) {
    return {
        imageUrl: 'https://picsum.photos/seed/placeholder/600/400',
        imageHint: 'placeholder'
    }
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
}

export const products: Product[] = [
  {
    id: '1',
    title: 'Aura Wireless Headphones',
    description: 'Experience immersive sound with these noise-cancelling wireless headphones. Perfect for music lovers and commuters. Long-lasting battery and comfortable design.',
    affiliateLink: '#',
    ...getImage('tech-1'),
    category: 'Tech',
    price: 149.99,
    platform: 'Amazon',
  },
  {
    id: '2',
    title: 'ChronoSmart Watch V2',
    description: 'Stay connected and track your fitness goals with the ChronoSmart Watch V2. Features a vibrant display, heart rate monitor, and seamless smartphone integration.',
    affiliateLink: '#',
    ...getImage('tech-2'),
    category: 'Tech',
    price: 199.00,
    platform: 'Flipkart',
  },
  {
    id: '3',
    title: 'SonosBlast Portable Speaker',
    description: 'Take your music anywhere with the SonosBlast portable speaker. This compact yet powerful speaker delivers rich, room-filling sound and is built for adventure.',
    affiliateLink: '#',
    ...getImage('tech-3'),
    category: 'Tech',
    price: 99.95,
    platform: 'Amazon',
  },
  {
    id: '4',
    title: 'MorningBrew Coffee Maker',
    description: 'Start your day right with the perfect cup of coffee. The MorningBrew is a programmable coffee maker that brews your coffee to perfection every time.',
    affiliateLink: '#',
    ...getImage('home-1'),
    category: 'Home',
    price: 79.50,
    platform: 'Generic',
  },
  {
    id: '5',
    title: 'RoboClean X1 Vacuum',
    description: 'Keep your floors spotless with the RoboClean X1. This smart robotic vacuum navigates your home with ease, picking up dirt, dust, and pet hair.',
    affiliateLink: '#',
    ...getImage('home-2'),
    category: 'Home',
    price: 249.00,
    platform: 'Flipkart',
  },
  {
    id: '6',
    title: 'PureZone Air Purifier',
    description: 'Breathe cleaner air with the PureZone Air Purifier. Its multi-stage filtration system captures allergens, smoke, and odors, creating a healthier home environment.',
    affiliateLink: '#',
    ...getImage('home-3'),
    category: 'Home',
    price: 129.99,
    platform: 'Amazon',
  },
  {
    id: '7',
    title: 'FlexiGrip Adjustable Dumbbells',
    description: 'Get a full body workout at home with the FlexiGrip adjustable dumbbells. Easily switch between weights to customize your strength training routine.',
    affiliateLink: '#',
    ...getImage('fitness-1'),
    category: 'Fitness',
    price: 399.00,
    platform: 'Generic',
  },
  {
    id: '8',
    title: 'ZenFlow Yoga Mat',
    description: 'Find your balance on the ZenFlow Yoga Mat. Made from eco-friendly materials, it provides excellent grip and cushioning for your practice.',
    affiliateLink: '#',
    ...getImage('fitness-2'),
    category: 'Fitness',
    price: 45.00,
    platform: 'Amazon',
  },
  {
    id: '9',
    title: 'PulseFit Fitness Tracker',
    description: 'Monitor your activity, sleep, and overall health with the PulseFit tracker. A sleek and lightweight companion to help you achieve your fitness goals.',
    affiliateLink: '#',
    ...getImage('fitness-3'),
    category: 'Fitness',
    price: 89.99,
    platform: 'Flipkart',
  },
];
