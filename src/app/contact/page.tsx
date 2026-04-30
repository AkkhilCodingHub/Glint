import styles from './contact.module.css';

export default function ContactPage() {
  return (
    <div className={styles.contactPage}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>Get in Touch</h1>
          <p className={styles.subtitle}>We're here to assist you with your luxury experience.</p>
        </header>

        <div className={styles.layout}>
          {/* Left Column: Info */}
          <div className={styles.info}>
            <div className={styles.infoBlock}>
              <h3>Email</h3>
              <p>bajwasunny902@gmail.com</p>
            </div>
            <div className={styles.infoBlock}>
              <h3>Phone</h3>
              <p>+91 98175 24135</p>
            </div>
            <div className={styles.infoBlock}>
              <h3>Instagram</h3>
              <p>@glintofficial</p>
            </div>
            <div className={styles.infoBlock}>
              <h3>Business Hours</h3>
              <p>Monday–Saturday: 10AM–7PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className={styles.formContainer}>
            <form className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Name</label>
                <input type="text" placeholder="Your Name" className={styles.input} />
              </div>
              <div className={styles.inputGroup}>
                <label>Email</label>
                <input type="email" placeholder="Your Email" className={styles.input} />
              </div>
              <div className={styles.inputGroup}>
                <label>Message</label>
                <textarea placeholder="How can we help?" className={styles.textarea}></textarea>
              </div>
              <button type="button" className="gold-button" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>
        </div>

        <div className={styles.brandStatement}>
          <p>"At Glint, we believe in delivering more than just products — we offer an experience defined by quality, elegance, and trust."</p>
        </div>
      </div>
    </div>
  );
}
