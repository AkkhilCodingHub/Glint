import styles from './contact.module.css';

export default function ContactPage() {
  return (
    <div className={styles.contactPage}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.subtitle}>
            At Glint, we are committed to delivering a seamless and sophisticated shopping experience. Whether you have inquiries about our collections, need assistance with your order, or require personalized guidance, our team is always ready to assist you.
          </p>
        </header>

        <div className={styles.content}>
          <div className={styles.textSection}>
            <p>
              We specialize in curated luxury essentials, including artificial jewelry, premium perfumes, and elegant watches, crafted to complement a modern and refined lifestyle.
            </p>
            
            <hr className={styles.divider} />
            
            <div className={styles.section}>
              <h2>Get in Touch</h2>
              <div className={styles.infoBlock}>
                <h3>Email</h3>
                <p>bajwasunny902@gmail.com</p>
              </div>
              <div className={styles.infoBlock}>
                <h3>Phone</h3>
                <p>+91 98175 24135</p>
              </div>
            </div>

            <hr className={styles.divider} />

            <div className={styles.section}>
              <h2>Connect with Us</h2>
              <p>Stay connected and explore our latest arrivals, exclusive collections, and style inspirations on Instagram:</p>
              <div className={styles.infoBlock}>
                <h3>Instagram</h3>
                <p>@glintofficial</p>
              </div>
            </div>

            <hr className={styles.divider} />

            <div className={styles.section}>
              <h2>Customer Assistance</h2>
              <p>
                Our support team strives to respond promptly to all queries. For any assistance related to products, orders, or general information, please feel free to reach out via email or phone. Your satisfaction is our priority.
              </p>
            </div>

            <hr className={styles.divider} />

            <div className={styles.section}>
              <h2>Business Hours</h2>
              <p>Monday – Saturday: 10:00 AM – 7:00 PM</p>
              <p>Sunday: Closed</p>
            </div>

            <hr className={styles.divider} />

            <div className={styles.section}>
              <h2>Our Commitment</h2>
              <p>
                At Glint, we believe in delivering more than just products — we offer an experience defined by quality, elegance, and trust. Every piece reflects our dedication to luxury, style, and customer satisfaction.
              </p>
            </div>
          </div>

          <div className={styles.formContainer}>
            <div className={styles.formBox}>
              <h2 className={styles.formTitle}>Send a Message</h2>
              <form className={styles.form}>
                <div className={styles.inputGroup}>
                  <input type="text" placeholder="Name" className={styles.input} />
                </div>
                <div className={styles.inputGroup}>
                  <input type="email" placeholder="Email" className={styles.input} />
                </div>
                <div className={styles.inputGroup}>
                  <textarea placeholder="Message" className={styles.textarea}></textarea>
                </div>
                <button type="button" className="primary-button" style={{ width: '100%' }}>SUBMIT</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
