import { FaPhone, FaMapMarkerAlt, FaClock, FaWhatsapp, FaTelegram, FaInstagram, FaVk, FaEnvelope } from 'react-icons/fa';
import './Contacts.css';

const Contacts = () => {
  return (
    <div className="contacts-page">
      <section className="contacts-hero">
        <div className="container">
          <h1 className="fade-in-up">Контакты</h1>
          <p className="fade-in-up">Свяжитесь со мной удобным способом</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contacts-content">
            <div className="contacts-info">
              <div className="contact-card">
                <div className="contact-icon">
                  <FaPhone />
                </div>
                <h3>Телефон</h3>
                <a href="tel:+79282776077">+7 (928) 277-60-77</a>
                <p>Звоните в любое время</p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <FaMapMarkerAlt />
                </div>
                <h3>Адрес</h3>
                <p>г. Махачкала,<br />ул. Примерная, 123</p>
                <span className="contact-note">Удобное расположение в центре</span>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <FaClock />
                </div>
                <h3>Режим работы</h3>
                <p>Пн-Вс: 9:00 - 21:00</p>
                <span className="contact-note">Работаем без выходных</span>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <FaEnvelope />
                </div>
                <h3>Email</h3>
                <a href="mailto:milana@example.com">milana@example.com</a>
                <p>Ответим в течение 24 часов</p>
              </div>
            </div>

            <div className="map-container">
              <h2>Как нас найти</h2>
              <div className="map-wrapper">
                <iframe
                  src="https://yandex.ru/map-widget/v1/?ll=47.502300,42.983300&z=12&l=map&pt=47.502300,42.983300,pm2rdm"
                  width="100%"
                  height="450"
                  frameBorder="0"
                  allowFullScreen
                  title="Карта Махачкалы"
                ></iframe>
              </div>
              <p className="map-description">
                Студия находится в центре города с удобной транспортной развязкой. 
                Есть парковка для автомобилей.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section messengers-section">
        <div className="container">
          <h2 className="section-title">Свяжитесь со мной</h2>
          <p className="section-subtitle">
            Выберите удобный способ связи
          </p>

          <div className="messengers-grid">
            <a 
              href="https://wa.me/79282776077" 
              target="_blank" 
              rel="noopener noreferrer"
              className="messenger-card whatsapp"
            >
              <FaWhatsapp />
              <h3>WhatsApp</h3>
              <p>Быстрый ответ</p>
              <span className="messenger-btn">Написать</span>
            </a>

            <a 
              href="https://t.me/+79282776077" 
              target="_blank" 
              rel="noopener noreferrer"
              className="messenger-card telegram"
            >
              <FaTelegram />
              <h3>Telegram</h3>
              <p>Онлайн чат</p>
              <span className="messenger-btn">Написать</span>
            </a>

            <a 
              href="https://instagram.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              className="messenger-card instagram"
            >
              <FaInstagram />
              <h3>Instagram</h3>
              <p>Фото работ</p>
              <span className="messenger-btn">Подписаться</span>
            </a>

            <a 
              href="https://vk.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              className="messenger-card vkontakte"
            >
              <FaVk />
              <h3>ВКонтакте</h3>
              <p>Сообщество</p>
              <span className="messenger-btn">Перейти</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section contact-form-section">
        <div className="container">
          <h2 className="section-title">Задайте вопрос</h2>
          <p className="section-subtitle">
            Отправьте сообщение, и я свяжусь с вами в ближайшее время
          </p>

          <form className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <input 
                  type="text" 
                  placeholder="Ваше имя" 
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="tel" 
                  placeholder="Телефон" 
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <input 
                type="email" 
                placeholder="Email (необязательно)" 
              />
            </div>

            <div className="form-group">
              <textarea 
                rows="5" 
                placeholder="Ваш вопрос или сообщение"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Отправить сообщение
            </button>
          </form>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Готовы записаться?</h2>
            <p>Выберите удобное время онлайн</p>
            <a href="/booking" className="btn btn-accent">
              Записаться онлайн
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacts;

