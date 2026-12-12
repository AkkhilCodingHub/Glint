import Link from 'next/link';
import Image from 'next/image';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
  name: string;
  image: string;
  href: string;
}

export default function CategoryCard({ name, image, href }: CategoryCardProps) {
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.imageContainer}>
        <Image 
          src={image} 
          alt={name} 
          fill 
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={styles.image}
        />
        <div className={styles.overlay}>
          <h2 className={styles.title}>{name}</h2>
          <span className={styles.cta}>Explore Collection</span>
        </div>
      </div>
    </Link>
  );
}
