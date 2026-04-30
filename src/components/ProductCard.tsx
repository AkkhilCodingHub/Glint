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
  return (
    <div className={styles.card}>
      <Link href={`/product/${id}`} className={styles.imageLink}>
        <div className={styles.imageContainer}>
          <Image 
            src={image} 
            alt={name} 
            fill 
            className={styles.image}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className={styles.overlay}>
            <button className="gold-button">Add to Cart</button>
          </div>
        </div>
      </Link>
      <div className={styles.info}>
        <span className={styles.category}>{category}</span>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.price}>₹{price.toLocaleString()}</p>
      </div>
    </div>
  );
}
