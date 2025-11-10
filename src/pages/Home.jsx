import { Link } from 'react-router-dom';
import { FaAward, FaHeart, FaShieldAlt, FaStar, FaArrowRight, FaQuoteLeft, FaCheckCircle, FaPhone } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-new">
        {/* Декоративные элементы */}
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="hero-shape hero-shape-3"></div>
        <div className="hero-pattern"></div>
        
        <div className="container">
          <div className="hero-content-center">
            <div className="hero-badge-elegant">
              <span className="badge-shine">✨</span>
              <span>Премиум Beauty Studio</span>
            </div>
            
            <h1 className="hero-title-elegant">
              Искусство <span className="accent-word">Красоты</span><br/>
              в Махачкале
            </h1>
            
            <p className="hero-tagline">
              Мастер Милана Ярметовна
            </p>
            
            <p className="hero-desc">
              Профессиональное ламинирование ресниц и бровей<br className="desktop-br"/>
              5 лет опыта • 1000+ довольных клиентов • Премиум материалы
            </p>
            
            <div className="hero-buttons-elegant">
              <Link to="/booking" className="btn-hero-elegant btn-primary-elegant">
                Записаться онлайн
              </Link>
              <a href="tel:+79282776077" className="btn-hero-elegant btn-secondary-elegant">
                <FaPhone /> +7 (928) 277-60-77
              </a>
            </div>
            
            <div className="hero-features-elegant">
              <div className="feature-elegant">
                <FaStar />
                <span>Премиум материалы</span>
              </div>
              <div className="feature-elegant">
                <FaHeart />
                <span>Индивидуальный подход</span>
              </div>
              <div className="feature-elegant">
                <FaAward />
                <span>Гарантия качества</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Волна внизу */}
        <div className="hero-wave-new">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0 C300,100 900,20 1200,80 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* About Preview */}
      <section className="section about-preview">
        <div className="container">
          <div className="about-preview-grid">
            <div className="about-preview-image">
              <div className="image-wrapper">
                <img 
                  src="https://img.freepik.com/free-photo/portrait-beautiful-woman-beauty-salon_155003-34567.jpg" 
                  alt="Милана Ярметовна"
                />
                <div className="image-decoration"></div>
              </div>
            </div>
            
            <div className="about-preview-content">
              <span className="section-label">О мастере</span>
              <h2 className="section-title">Милана Ярметовна</h2>
              <p className="section-text">
                Я создаю не просто красоту – я помогаю вам почувствовать уверенность. 
                Каждая процедура – это искусство, требующее мастерства, внимания к деталям 
                и любви к своему делу.
              </p>
              <p className="section-text">
                За 5 лет работы я помогла более чем 1000 женщинам раскрыть свою естественную 
                красоту. Использую только премиальные материалы и современные техники.
              </p>
              
              <div className="credentials">
                <div className="credential-item">
                  <FaAward className="credential-icon" />
                  <div>
                    <strong>Сертифицированный мастер</strong>
                    <span>Международные сертификаты</span>
                  </div>
                </div>
                <div className="credential-item">
                  <FaStar className="credential-icon" />
                  <div>
                    <strong>Рейтинг 5.0</strong>
                    <span>Более 500 отзывов</span>
                  </div>
                </div>
              </div>
              
              <Link to="/about" className="btn btn-outline">
                Узнать больше
                <FaArrowRight className="btn-icon" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section services-grid-section">
        <div className="container">
          <div className="section-header-center">
            <span className="section-label">Наши услуги</span>
            <h2 className="section-title">Что мы предлагаем</h2>
            <p className="section-subtitle">
              Профессиональные процедуры для вашей естественной красоты
            </p>
          </div>
          
          <div className="services-grid-premium">
            <div className="service-card-premium">
              <div className="service-image-premium placeholder-service-1">
                <div className="service-placeholder-content">
                  <span className="service-placeholder-icon">💫</span>
                  <span className="service-placeholder-text">Ламинирование<br/>Ресниц</span>
                </div>
                <div className="service-overlay-premium"></div>
              </div>
              <div className="service-content-premium">
                <h3>Ламинирование ресниц</h3>
                <p>Придайте ресницам идеальный изгиб и объем. Эффект сохраняется до 8 недель.</p>
                <div className="service-meta">
                  <span className="service-price">от 2500₽</span>
                  <span className="service-duration">1.5 часа</span>
                </div>
                <Link to="/services" className="service-link">
                  Подробнее <FaArrowRight />
                </Link>
              </div>
            </div>
            
            <div className="service-card-premium featured">
              <div className="featured-badge">Хит сезона</div>
              <div className="service-image-premium placeholder-service-2">
                <div className="service-placeholder-content">
                  <span className="service-placeholder-icon">✨</span>
                  <span className="service-placeholder-text">Ламинирование<br/>Бровей</span>
                </div>
                <div className="service-overlay-premium"></div>
              </div>
              <div className="service-content-premium">
                <h3>Ламинирование бровей</h3>
                <p>Создайте идеальную форму и укладку бровей на длительный срок.</p>
                <div className="service-meta">
                  <span className="service-price">от 2000₽</span>
                  <span className="service-duration">1 час</span>
                </div>
                <Link to="/services" className="service-link">
                  Подробнее <FaArrowRight />
                </Link>
              </div>
            </div>
            
            <div className="service-card-premium">
              <div className="service-image-premium placeholder-service-3">
                <div className="service-placeholder-content">
                  <span className="service-placeholder-icon">🌟</span>
                  <span className="service-placeholder-text">Комплекс<br/>Ресницы + Брови</span>
                </div>
                <div className="service-overlay-premium"></div>
              </div>
              <div className="service-content-premium">
                <h3>Комплекс: ресницы + брови</h3>
                <p>Полный образ в одном посещении. Экономьте время и деньги.</p>
                <div className="service-meta">
                  <span className="service-price">4000₽</span>
                  <span className="service-duration">2.5 часа</span>
                </div>
                <Link to="/services" className="service-link">
                  Подробнее <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-choose-us">
        <div className="why-bg-decoration"></div>
        <div className="container">
          <div className="section-header-center">
            <span className="section-label">Преимущества</span>
            <h2 className="section-title">Почему выбирают нас</h2>
          </div>
          
          <div className="features-grid-premium">
            <div className="feature-card-premium">
              <div className="feature-icon-premium">
                <FaAward />
              </div>
              <h3>Опыт и экспертиза</h3>
              <p>Более 5 лет успешной практики и постоянное обучение новым техникам</p>
            </div>
            
            <div className="feature-card-premium">
              <div className="feature-icon-premium">
                <FaHeart />
              </div>
              <h3>Индивидуальный подход</h3>
              <p>Учитываем ваши особенности и создаем уникальный образ для каждого</p>
            </div>
            
            <div className="feature-card-premium">
              <div className="feature-icon-premium">
                <FaShieldAlt />
              </div>
              <h3>Премиум материалы</h3>
              <p>Используем только сертифицированные средства лучших мировых брендов</p>
            </div>
            
            <div className="feature-card-premium">
              <div className="feature-icon-premium">
                <FaStar />
              </div>
              <h3>Гарантия результата</h3>
              <p>Уверены в качестве работы и предоставляем гарантию на все процедуры</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header-center">
            <span className="section-label">Отзывы</span>
            <h2 className="section-title">Что говорят наши клиенты</h2>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <FaQuoteLeft className="quote-icon" />
              <p className="testimonial-text">
                "Милана - настоящий профессионал! Результат превзошел все ожидания. 
                Ресницы выглядят естественно и невероятно красиво. Буду приходить только к ней!"
              </p>
              <div className="testimonial-author">
                <strong>Амина</strong>
                <span>Ламинирование ресниц</span>
              </div>
              <div className="testimonial-rating">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>
            
            <div className="testimonial-card highlighted">
              <FaQuoteLeft className="quote-icon" />
              <p className="testimonial-text">
                "Давно искала мастера, который понимает, что я хочу. Милана с первого раза 
                создала идеальную форму бровей. Теперь моя постоянная!"
              </p>
              <div className="testimonial-author">
                <strong>Патимат</strong>
                <span>Ламинирование бровей</span>
              </div>
              <div className="testimonial-rating">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>
            
            <div className="testimonial-card">
              <FaQuoteLeft className="quote-icon" />
              <p className="testimonial-text">
                "Очень довольна комплексной процедурой! Все прошло быстро и комфортно. 
                Результат держится уже больше месяца. Рекомендую всем подругам!"
              </p>
              <div className="testimonial-author">
                <strong>Марьям</strong>
                <span>Комплекс: ресницы + брови</span>
              </div>
              <div className="testimonial-rating">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section-premium">
        <div className="cta-bg cta-bg-gradient">
          <div className="cta-overlay"></div>
        </div>
        
        <div className="container">
          <div className="cta-content-premium">
            <h2>Готовы к преображению?</h2>
            <p>Запишитесь на процедуру сейчас и получите консультацию мастера бесплатно</p>
            <div className="cta-buttons-premium">
              <Link to="/booking" className="btn btn-accent">
                Записаться онлайн
              </Link>
              <a href="tel:+79282776077" className="btn btn-outline">
                Позвонить сейчас
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
