export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <strong>uzum market</strong>
            <p>Bu demo qidiruv dropdown, Katalog route, alohida sevimlilar va savatcha sahifalari, product detail va tun-kun tema almashtirishni bitta HTML ichiga jamlaydi.</p>
          </div>
          <div className="footer-links">
            <h4>Xaridor uchun</h4>
            <a href="#">Yetkazib berish</a>
            <a href="#">To'lov usullari</a>
            <a href="#">Qaytarish</a>
            <a href="#">Yordam markazi</a>
          </div>
          <div className="footer-links">
            <h4>Kategoriyalar</h4>
            <a href="#catalog">Katalog</a>
            <a href="#category/elektronika">Elektronika</a>
            <a href="#category/gozallik">Go'zallik</a>
            <a href="#category/sovga">Sovg'alar</a>
          </div>
          <div className="footer-links">
            <h4>Bog'lanish</h4>
            <a href="#">+998 90 000 00 00</a>
            <a href="#">support@demo.uz</a>
            <a href="#">Toshkent, O'zbekiston</a>
            <a href="#">24/7 yordam</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Interaktiv Uzum clone demo. Barcha huquqlar himoyalangan.</p>
          <div className="pay-row">
            <span className="pay-tag">VISA</span>
            <span className="pay-tag">Mastercard</span>
            <span className="pay-tag">Humo</span>
            <span className="pay-tag">UzCard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
