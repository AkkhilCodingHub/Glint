import styles from './collection.module.css';
import ProductCard from '@/components/ProductCard';
import clientPromise from '@/lib/mongodb';
import { Product } from '@/data/products';
import { notFound } from 'next/navigation';

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  
  if (!slug) return notFound();

  const collectionMap: Record<string, { title: string, category: string | null }> = {
    'all-jewellery': { title: 'ALL JEWELLERY', category: null },
    'best-sellers': { title: 'BEST SELLERS', category: 'Watches' },
    'bracelets': { title: 'BRACELETS', category: 'Jewelry' },
    'chains': { title: 'CHAINS', category: 'Jewelry' },
    'earrings': { title: 'EARRINGS', category: 'Jewelry' },
    'pendants': { title: 'PENDANTS', category: 'Jewelry' },
    'rings': { title: 'RINGS', category: 'Jewelry' },
    'all-apparel': { title: 'ALL APPAREL', category: 'Apparel' },
    'glint-core-collection-1.0': { title: 'GLINT CORE 1.0', category: 'Apparel' },
    'cult-classic': { title: 'CULT CLASSIC', category: 'Apparel' },
    't-shirts': { title: 'T-SHIRTS', category: 'Apparel' },
    'shirts': { title: 'SHIRTS', category: 'Apparel' },
    'hoodies': { title: 'HOODIES', category: 'Apparel' },
  };

  const config = collectionMap[slug];
  const title = config ? config.title : slug.replace(/-/g, ' ').toUpperCase();

  let dbProducts: Product[] = [];
  try {
    const client = await clientPromise;
    const db = client.db();
    const items = await db.collection('products').find({}).toArray();
    dbProducts = items.map(item => {
      const { _id, ...rest } = item;
      return { id: String(_id), ...rest } as Product;
    });
  } catch (err) {
    console.error('Server Side Database Fetch Error:', err);
  }

  const filteredProducts = config?.category 
    ? dbProducts.filter(p => p.category === config.category)
    : dbProducts;

  return (
    <div className={styles.collectionPage}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>{title}</h1>
          <div className={styles.toolbar}>
            <div className={styles.filterBtn}>FILTER <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg></div>
            <div className={styles.sortBy}>SORT BY <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg></div>
          </div>
        </header>
        <div className={styles.grid}>
          {filteredProducts.map((p) => <ProductCard key={p.id} {...p} />)}
        </div>
      </div>
    </div>
  );
}
