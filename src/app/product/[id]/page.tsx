import { products } from '@/data/products';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import styles from './product.module.css';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import StickyPurchaseBar from '@/components/StickyPurchaseBar';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find(p => p.id === id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className={styles.productPage}>
      <div className="container">
        <div className={styles.breadcrumb}>
          <Link href="/">HOME</Link> / <Link href="/shop">SHOP</Link> / <span>{product.name}</span>
        </div>

        <div className={styles.layout}>
          {/* Left: Image Gallery */}
          <div className={styles.imageSection}>
            <div className={styles.mainImage}>
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.image}
                priority
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className={styles.details}>
            <div className={styles.header}>
              <h1 className={styles.name}>{product.name}</h1>
              <div className={styles.priceRow}>
                <span className={styles.price}>Rs. {product.price.toLocaleString()}</span>
                <span className={styles.oldPrice}>Rs. {(product.price * 1.4).toLocaleString()}</span>
              </div>
              <p className={styles.taxInfo}>Tax included. Shipping calculated at checkout.</p>
            </div>

            <div className={styles.purchaseBox}>
              <div className={styles.selector}>
                <label>QUANTITY</label>
                <div className={styles.quantityControl}>
                  <button className={styles.qtyBtn}>-</button>
                  <span className={styles.qtyVal}>1</span>
                  <button className={styles.qtyBtn}>+</button>
                </div>
              </div>
              <button className={styles.mainAddBtn}>ADD TO CART</button>
              <button className={styles.buyNow}>BUY IT NOW</button>
            </div>

            <div className={styles.accordions}>
              <details className={styles.accordion} open>
                <summary>ABOUT THIS ITEM</summary>
                <div className={styles.accordionContent}>
                  <p>{product.description}</p>
                </div>
              </details>
              <details className={styles.accordion}>
                <summary>SPECIFICATIONS</summary>
                <div className={styles.accordionContent}>
                  <ul className={styles.detailsList}>
                    {product.details?.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </details>
              <details className={styles.accordion}>
                <summary>EXCHANGE & RETURN POLICY</summary>
                <div className={styles.accordionContent}>
                  <p>7-day hassle-free returns. Free express shipping all over India.</p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>COMPLETE THE LOOK</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map(p => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          </section>
        )}
      </div>
      
      <StickyPurchaseBar 
        name={product.name} 
        price={product.price} 
        image={product.image} 
      />
    </div>
  );
}
