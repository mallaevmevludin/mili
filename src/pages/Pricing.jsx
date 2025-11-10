import { Link } from 'react-router-dom';
import { FaCheck, FaStar } from 'react-icons/fa';
import './Pricing.css';

const Pricing = () => {
  const pricingPlans = [
    {
      id: 1,
      title: 'Ламинирование ресниц',
      price: '2500',
      duration: '1.5 часа',
      popular: false,
      features: [
        'Консультация мастера',
        'Подготовка и очищение',
        'Профессиональные составы',
        'Питательные сыворотки',
        'Рекомендации по уходу',
        'Эффект до 2 месяцев'
      ]
    },
    {
      id: 2,
      title: 'Ламинирование бровей',
      price: '2000',
      duration: '1 час',
      popular: false,
      features: [
        'Консультация мастера',
        'Моделирование формы',
        'Профессиональные составы',
        'Окрашивание бровей',
        'Укладка и фиксация',
        'Эффект до 2 месяцев'
      ]
    },
    {
      id: 3,
      title: 'Комплекс: ресницы + брови',
      price: '4000',
      originalPrice: '4500',
      duration: '2.5 часа',
      popular: true,
      features: [
        'Полная консультация',
        'Ламинирование ресниц',
        'Ламинирование бровей',
        'Гармоничное сочетание',
        'Премиум материалы',
        'Экономия 500 рублей',
        'Индивидуальный подход',
        'Долгосрочный эффект'
      ]
    }
  ];

  return (
    <div className="pricing-page">
      <section className="pricing-hero">
        <div className="container">
          <h1 className="fade-in-up">Цены на услуги</h1>
          <p className="fade-in-up">Честные цены без скрытых платежей</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.id} 
                className={`pricing-card ${plan.popular ? 'pricing-card-popular' : ''}`}
              >
                {plan.popular && (
                  <div className="popular-badge">
                    <FaStar /> Популярный выбор
                  </div>
                )}
                
                <h3>{plan.title}</h3>
                
                <div className="pricing-price">
                  {plan.originalPrice && (
                    <span className="original-price">{plan.originalPrice} ₽</span>
                  )}
                  <div className="current-price">
                    <span className="price-amount">{plan.price}</span>
                    <span className="price-currency">₽</span>
                  </div>
                </div>

                <p className="pricing-duration">{plan.duration}</p>

                <ul className="pricing-features">
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <FaCheck />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/booking" 
                  className={`btn ${plan.popular ? 'btn-accent' : 'btn-primary'}`}
                >
                  Записаться
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section additional-info">
        <div className="container">
          <h2 className="section-title">Дополнительная информация</h2>
          
          <div className="info-grid">
            <div className="info-card">
              <h3>Что входит в стоимость?</h3>
              <ul>
                <li>Профессиональная консультация</li>
                <li>Все необходимые материалы премиум-качества</li>
                <li>Индивидуальный подбор формы и изгиба</li>
                <li>Рекомендации по уходу после процедуры</li>
                <li>Комфортная атмосфера в студии</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Специальные предложения</h3>
              <ul>
                <li>Скидка 10% при первом посещении</li>
                <li>Комплексная процедура - экономия 500₽</li>
                <li>Накопительная система скидок для постоянных клиентов</li>
                <li>Приведи подругу - получи бонус</li>
                <li>Сезонные акции и спецпредложения</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Способы оплаты</h3>
              <ul>
                <li>Наличные</li>
                <li>Банковские карты (Visa, Mastercard, Мир)</li>
                <li>Оплата по QR-коду</li>
                <li>Система быстрых платежей (СБП)</li>
                <li>Предоплата при онлайн-записи</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Гарантии качества</h3>
              <ul>
                <li>Только сертифицированные материалы</li>
                <li>Гипоаллергенные профессиональные составы</li>
                <li>Опыт работы более 5 лет</li>
                <li>Регулярное повышение квалификации</li>
                <li>Бесплатная коррекция при необходимости</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container">
          <h2 className="section-title">Часто задаваемые вопросы</h2>
          
          <div className="faq-list">
            <div className="faq-item">
              <h3>Как долго держится эффект?</h3>
              <p>Эффект от ламинирования сохраняется от 6 до 8 недель, в зависимости от индивидуальных особенностей и правильного ухода.</p>
            </div>

            <div className="faq-item">
              <h3>Можно ли делать ламинирование во время беременности?</h3>
              <p>Да, процедура безопасна, так как используются гипоаллергенные составы. Однако рекомендуем предварительно проконсультироваться с врачом.</p>
            </div>

            <div className="faq-item">
              <h3>Как ухаживать после процедуры?</h3>
              <p>Первые 24 часа избегайте контакта с водой. Далее можно вести обычный образ жизни. Рекомендуется использовать питательные масла для поддержания эффекта.</p>
            </div>

            <div className="faq-item">
              <h3>Есть ли противопоказания?</h3>
              <p>Противопоказания минимальны: воспалительные заболевания глаз, недавние операции на глазах, индивидуальная непереносимость компонентов.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Готовы записаться?</h2>
            <p>Выберите удобное время онлайн или позвоните нам</p>
            <div className="cta-buttons">
              <Link to="/booking" className="btn btn-accent">
                Записаться онлайн
              </Link>
              <a href="tel:+79282776077" className="btn btn-outline">
                Позвонить
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;

