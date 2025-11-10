import { Link } from 'react-router-dom';
import { FaEye, FaClock, FaCheckCircle } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Ламинирование ресниц',
      description: 'Процедура, которая придает ресницам красивый изгиб, делает их более темными и объемными без использования туши',
      gradient: 'linear-gradient(135deg, #C9A9A6 0%, #E8D5C4 100%)',
      icon: '👁️',
      duration: '1.5 часа',
      effect: 'до 2 месяцев',
      benefits: [
        'Естественный объем и изгиб',
        'Визуальное удлинение ресниц',
        'Насыщенный темный цвет',
        'Укрепление структуры ресниц',
        'Не требует ежедневного макияжа',
        'Подходит для чувствительных глаз'
      ]
    },
    {
      id: 2,
      title: 'Ламинирование бровей',
      description: 'Создание идеальной формы и укладки бровей с эффектом фиксации, которая держится неделями',
      gradient: 'linear-gradient(135deg, #B8956A 0%, #C9A9A6 100%)',
      icon: '✨',
      duration: '1 час',
      effect: 'до 2 месяцев',
      benefits: [
        'Идеальная форма без ежедневной укладки',
        'Визуальное увеличение густоты',
        'Коррекция непослушных волосков',
        'Питание и укрепление волосков',
        'Естественный ухоженный вид',
        'Гипоаллергенные составы'
      ]
    },
    {
      id: 3,
      title: 'Комплекс: ресницы + брови',
      description: 'Полный комплекс процедур для идеального образа. Экономьте время и получайте скидку',
      gradient: 'linear-gradient(135deg, #E8D5C4 0%, #B8956A 100%)',
      icon: '💎',
      duration: '2.5 часа',
      effect: 'до 2 месяцев',
      benefits: [
        'Комплексный подход к красоте',
        'Экономия до 15% от стоимости',
        'Гармоничное сочетание',
        'Одно посещение - полный результат',
        'Индивидуальный подбор формы',
        'Премиум материалы'
      ]
    }
  ];

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1 className="fade-in-up">Наши услуги</h1>
          <p className="fade-in-up">Профессиональное ламинирование для вашей естественной красоты</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`service-detail ${index % 2 === 1 ? 'service-detail-reverse' : ''}`}
            >
              <div 
                className="service-detail-image" 
                style={{ background: service.gradient }}
              >
                <div className="service-image-placeholder">
                  <span className="service-image-icon">{service.icon}</span>
                  <span className="service-image-text">{service.title}</span>
                </div>
              </div>
              <div className="service-detail-content">
                <h2>{service.title}</h2>
                <p className="service-description">{service.description}</p>
                
                <div className="service-info">
                  <div className="service-info-item">
                    <FaClock />
                    <div>
                      <strong>Длительность</strong>
                      <span>{service.duration}</span>
                    </div>
                  </div>
                  <div className="service-info-item">
                    <FaEye />
                    <div>
                      <strong>Эффект сохраняется</strong>
                      <span>{service.effect}</span>
                    </div>
                  </div>
                </div>

                <div className="service-benefits">
                  <h3>Преимущества процедуры:</h3>
                  <ul>
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx}>
                        <FaCheckCircle />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-actions">
                  <Link to="/booking" className="btn btn-primary">
                    Записаться на процедуру
                  </Link>
                  <Link to="/pricing" className="btn btn-outline">
                    Посмотреть цены
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <h2 className="section-title">Как проходит процедура</h2>
          <p className="section-subtitle">
            Профессиональный подход на каждом этапе
          </p>

          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Консультация</h3>
              <p>Обсуждаем ваши пожелания и подбираем оптимальный вариант процедуры</p>
            </div>

            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Подготовка</h3>
              <p>Тщательно очищаем и подготавливаем ресницы/брови к процедуре</p>
            </div>

            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Нанесение составов</h3>
              <p>Используем профессиональные гипоаллергенные средства премиум-класса</p>
            </div>

            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Результат</h3>
              <p>Наслаждайтесь результатом и получайте рекомендации по уходу</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Запишитесь на консультацию</h2>
            <p>Подберем идеальную процедуру именно для вас</p>
            <Link to="/booking" className="btn btn-accent">
              Записаться онлайн
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

