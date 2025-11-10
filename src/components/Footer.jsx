import { Link } from 'react-router-dom';
import { FaWhatsapp, FaTelegram, FaInstagram, FaVk, FaPhone, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Милана Ярметовна</h3>
            <p>Профессиональное ламинирование ресниц и бровей в Махачкале</p>
            <div className="social-links">
              <a href="https://wa.me/79282776077" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="https://t.me/+79282776077" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Telegram">
                <FaTelegram />
              </a>
              <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://vk.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="VKontakte">
                <FaVk />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Навигация</h4>
            <ul className="footer-links">
              <li><Link to="/">Главная</Link></li>
              <li><Link to="/services">Услуги</Link></li>
              <li><Link to="/pricing">Цены</Link></li>
              <li><Link to="/gallery">Галерея</Link></li>
              <li><Link to="/about">О мастере</Link></li>
              <li><Link to="/contacts">Контакты</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Контакты</h4>
            <ul className="footer-contacts">
              <li>
                <FaPhone />
                <a href="tel:+79282776077">+7 (928) 277-60-77</a>
              </li>
              <li>
                <FaMapMarkerAlt />
                <span>г. Махачкала, ул. Примерная, 123</span>
              </li>
              <li>
                <FaClock />
                <span>Пн-Вс: 9:00 - 21:00</span>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Запись онлайн</h4>
            <p>Запишитесь на процедуру прямо сейчас!</p>
            <Link to="/booking" className="btn btn-accent">
              Записаться
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Милана Ярметовна. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

