import styles from './legal.module.css';

interface LegalPageProps {
  title: string;
  content: React.ReactNode;
}

export default function LegalLayout({ title, content }: LegalPageProps) {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>{title}</h1>
        </header>
        <div className={styles.content}>
          {content}
        </div>
      </div>
    </div>
  );
}
