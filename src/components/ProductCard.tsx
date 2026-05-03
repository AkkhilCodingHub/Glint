import Image from 'next/image';
import Link from 'next/link';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  const oldPrice = price * 1.4;

  return (
    <div className={styles.card}>
      <Link href={`/product/${id}`} className={styles.imageLink}>
        <div className={styles.imageContainer}>
          <Image 
            src={image} 
            alt={name} 
            fill 
            className={styles.image}
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </div>
      </Link>
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.priceRow}>
          <span className={styles.price}>Rs. {price.toLocaleString()}</span>
          <span className={styles.oldPrice}>Rs. {oldPrice.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
