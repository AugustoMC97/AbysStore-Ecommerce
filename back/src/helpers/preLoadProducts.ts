import { AppDataSource } from '../config/dataSource';
import { Product } from '../entities/Product';
import { ProductRepository } from '../repositories/product.repository';

interface IProduct {
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const productsToPreLoad: IProduct[] = [
  {
    name: 'iPhone 16PRO',
    price: 1500,
    description: 'Experience power and elegance with the iPhone 11: capture stunning moments with its dual-camera system, enjoy exceptional performance, and immerse yourself in a brilliant Liquid Retina display. Discover a world of possibilities in the palm of your hand!',
    image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-16-pro-model-unselect-gallery-1-202409?wid=5120&hei=2880&fmt=webp&qlt=70&.v=aWs5czA5aDFXU0FlMGFGRlpYRXk2UWFRQXQ2R0JQTk5udUZxTkR3ZVlpTEJnOG9obkp6NERCS3lnVm1tcnlVUjBoUVhuTWlrY2hIK090ZGZZbk9HeE1xUVVnSHY5eU9CcGxDMkFhalkvT0NuWUpOMGpEMHVTZEtYYVA3c1B3UzVmbW94YnYxc1YvNXZ4emJGL0IxNFp3&traceId=1',
    categoryId: 1,
    stock: 10,
  },
  {
    name: 'MacBook PRO M4',
    price: 999,
    description: 'Embrace efficiency and sophistication with the MacBook Air: lightweight design meets powerful performance, stunning Retina display brings your work to life, and all-day battery life keeps you productive wherever you go. Elevate your computing experience with the MacBook Air.',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-cto-hero-202410?wid=840&hei=504&fmt=jpeg&qlt=90&.v=1731525368099',
    categoryId: 2,
    stock: 10,
  },
  {
    name: 'iPad Pro',
    price: 799,
    description: 'Unleash your creativity and productivity with the iPad Pro: powerful performance, stunning Liquid Retina display, and all-day battery life make the iPad Pro the perfect tool for work and play. Transform your ideas into reality with the iPad Pro.',
    image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-pro-model-select-gallery-2-202405?wid=5120&hei=2880&fmt=webp&qlt=70&.v=cXN0QTVTNDBtbGIzcy91THBPRThnMkpvMjZnN3E5aGRZVXJIWmhFMitJSU9WV3R2ZHdZMXRzTjZIcWdMTlg4eUJQYkhSV3V1dC9oa0s5K3lqMGtUaFMvR01EVDlzK0hIS1J2bTdpY0pVeTBWNTFabEhVdlFNSjJrWGh4dTRLbEk&traceId=1',
    categoryId: 3,
    stock: 10,
  },
  {
    name: 'Apple Watch Series 6',
    price: 399,
    description: 'Stay connected and healthy with the Apple Watch Series 6: track your workouts, monitor your health, and stay in touch with the people and information you care about most. Experience the future of health and wellness with the Apple Watch Series 6.',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/s10-case-unselect-gallery-1-202409?wid=5120&hei=3280&fmt=p-jpg&qlt=80&.v=1724620940808',
    categoryId: 4,
    stock: 10,
  },
  {
    name: 'AirPods Pro',
    price: 249,
    description: 'Immerse yourself in sound with the AirPods Pro: active noise cancellation, transparency mode, and customizable fit make the AirPods Pro the perfect companion for music, calls, and everything in between. Elevate your audio experience with the AirPods Pro.',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-4-hero-select-202409?wid=976&hei=916&fmt=jpeg&qlt=90&.v=1725502960502',
    categoryId: 5,
    stock: 10,
  },
  {
    name: 'HomePod mini',
    price: 99,
    description: 'Elevate your home audio experience with the HomePod mini: immersive sound, intelligent assistant, and smart home hub make the HomePod mini the perfect addition to your home. Enjoy a world of music, news, and more with the HomePod mini.',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/homepod-select-202210?wid=1080&hei=1080&fmt=jpeg&qlt=90&.v=1670557209908',
    categoryId: 6,
    stock: 10,
  },
  {
    name: 'iPhone 15',
    price: 999,
    description: 'Discover innovation with the iPhone 15: advanced camera system, powerful performance, and a stunning Super Retina display deliver an exceptional smartphone experience designed for everyday excellence.',
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_hero.png',
    categoryId: 1,
    stock: 10,
  },
  {
    name: 'iPhone 15 Pro Max',
    price: 1299,
    description: 'Push the limits with the iPhone 15 Pro Max: titanium design, incredible camera capabilities, and blazing-fast performance redefine what a smartphone can achieve.',
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-15-pro-max.png',
    categoryId: 1,
    stock: 10,
  },
  {
    name: 'MacBook Air M3',
    price: 1199,
    description: 'Experience the perfect balance of power and portability with the MacBook Air M3: ultra-thin design, incredible battery life, and next-generation performance for work and creativity anywhere.',
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/mba_13_m3_2024_hero.png',
    categoryId: 2,
    stock: 10,
  },
  {
    name: 'Mac Mini M2',
    price: 699,
    description: 'Small size, massive performance: Mac mini with M2 delivers powerful computing capabilities in a compact design, perfect for professionals and home users alike.',
    image: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111837_mac-mini-2023-m2-pro.png',
    categoryId: 2,
    stock: 10,
  },
  {
    name: 'iPad Air',
    price: 599,
    description: 'Lightweight yet powerful, the iPad Air offers stunning visuals, smooth performance, and versatility for creativity, productivity, and entertainment on the go.',
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/122241-122242-ipad-air-11inch-13inch-m3.png',
    categoryId: 3,
    stock: 10,
  },
  {
    name: 'Apple Watch Series 9',
    price: 429,
    description: 'Stay active, healthy, and connected with Apple Watch Series 9: advanced sensors, powerful performance, and seamless integration with your digital life.',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/s9-case-unselect-gallery-1-202309?wid=5120&hei=3280&fmt=p-jpg&qlt=80&.v=1693500199816',
    categoryId: 4,
    stock: 10,
  },
  {
    name: 'Apple Watch Ultra 2',
    price: 799,
    description: 'Built for adventure, Apple Watch Ultra 2 features a rugged titanium case, advanced GPS, and incredible battery life designed for extreme conditions and athletes.',
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/111832-watch-ultra-2.png',
    categoryId: 4,
    stock: 10,
  },
  {
    name: 'AirPods Max',
    price: 549,
    description: 'Experience high-fidelity audio with AirPods Max: premium materials, spatial audio, and advanced noise cancellation create an unparalleled listening experience.',
    image: 'https://www.apple.com/v/airpods-max/j/images/overview/bento/midnight/bento_1_airpod_max_midnight__4jy1tkqh9qay_xlarge_2x.jpg',
    categoryId: 5,
    stock: 10,
  },
  {
    name: 'Apple TV 4K',
    price: 179,
    description: 'Transform your entertainment with Apple TV 4K: stunning visuals, immersive sound, and seamless integration with your Apple ecosystem for the ultimate home experience.',
    image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/apple-tv-4k-hero-select-202210_FMT_WHH?wid=940&hei=1112&fmt=p-jpg&qlt=95&.v=a3VoZW85YUhreXN3ZFlSUDc3a0tqdlRjVUpERFZzUktXVTBUUFNkS25kMjErL0U3SmlkcS9OZS9IVndZZXlkdkJmTGVvcTBqQ2Fsdm9tM2FFUWdKbSt3NGlXaU8yMlZ1UlVqdVNsU1lIRE5PUkxCZVpURThCU2t0dkFGL3BxTTY',
    categoryId: 6,
    stock: 10,
  },
  {
    name: 'Magic Keyboard',
    price: 199,
    description: 'Enhance productivity with the Magic Keyboard: responsive keys, sleek design, and seamless connectivity make typing comfortable and efficient.',
    image: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/112037_MQ052_E.jpg',
    categoryId: 6,
    stock: 10,
  },
];

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length) await AppDataSource.createQueryBuilder().insert().into(Product).values(productsToPreLoad).execute();
  console.log('Products preloaded');
};
