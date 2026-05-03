import styles from './AnnouncementBar.module.css';

export default function AnnouncementBar() {
  const items = [
    "FREE EXPRESS SHIPPING ALL OVER INDIA",
    "CASH ON DELIVERY AVAILABLE NOW",
    "NEW ARRIVALS EVERY WEEK - SHOP NOW",
    "FREE SHIPPING ON ORDERS ABOVE ₹999"
  ];

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {/* Repeat items multiple times for a seamless loop */}
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <span key={index} className="marquee-item">{item}</span>
        ))}
      </div>
    </div>
  );
}
