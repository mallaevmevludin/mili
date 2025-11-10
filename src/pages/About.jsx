import { Link } from 'react-router-dom';
import { FaAward, FaGraduationCap, FaHeart, FaStar, FaCertificate, FaUsers } from 'react-icons/fa';
import './About.css';

const About = () => {
  const achievements = [
    {
      icon: <FaGraduationCap />,
      title: 'Образование',
      description: 'Профессиональное образование и регулярное повышение квалификации'
    },
    {
      icon: <FaAward />,
      title: '5+ лет опыта',
      description: 'Более 5 лет успешной практики в индустрии красоты'
    },
    {
      icon: <FaUsers />,
      title: '1000+ клиентов',
      description: 'Более тысячи довольных клиентов и положительных отзывов'
    },
    {
      icon: <FaCertificate />,
      title: 'Сертификаты',
      description: 'Все необходимые сертификаты и разрешения'
    }
  ];

  const certificates = [
    {
      id: 1,
      title: 'Сертификат по ламинированию ресниц',
      gradient: 'linear-gradient(135deg, #C9A9A6 0%, #E8D5C4 100%)',
      icon: '📜'
    },
    {
      id: 2,
      title: 'Сертификат по ламинированию бровей',
      gradient: 'linear-gradient(135deg, #B8956A 0%, #C9A9A6 100%)',
      icon: '🏆'
    },
    {
      id: 3,
      title: 'Курс повышения квалификации',
      gradient: 'linear-gradient(135deg, #E8D5C4 0%, #B8956A 100%)',
      icon: '🎓'
    }
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="fade-in-up">О мастере</h1>
          <p className="fade-in-up">Милана Ярметовна - ваш эксперт по красоте</p>
        </div>
      </section>

      <section className="section about-intro">
        <div className="container">
          <div className="about-intro-content">
            <div className="about-image">
              <div className="about-image-placeholder">
                <span className="about-icon">👩‍⚕️</span>
                <span className="about-text">Милана<br/>Ярметовна</span>
              </div>
              <div className="about-image-decoration"></div>
            </div>
            
            <div className="about-text">
              <h2>Привет! Я Милана Ярметовна</h2>
              <p>
                Я профессиональный мастер по ламинированию ресниц и бровей с более чем 5-летним опытом работы. 
                Моя миссия - помочь каждой женщине раскрыть свою естественную красоту и почувствовать себя увереннее.
              </p>
              <p>
                За время моей работы я помогла более чем 1000 клиентам обрести идеальный образ. Я постоянно 
                совершенствую свои навыки, посещаю мастер-классы и курсы повышения квалификации, чтобы предлагать 
                вам только лучшие и самые современные техники.
              </p>
              <p>
                Для меня важен индивидуальный подход к каждому клиенту. Я всегда внимательно слушаю ваши пожелания 
                и предлагаю оптимальные решения, учитывая особенности вашей внешности. Работаю только с 
                сертифицированными материалами премиум-класса, которые безопасны и дают долгосрочный эффект.
              </p>
              
              <div className="about-stats">
                <div className="stat-item">
                  <FaStar />
                  <div>
                    <strong>5.0</strong>
                    <span>Рейтинг</span>
                  </div>
                </div>
                <div className="stat-item">
                  <FaHeart />
                  <div>
                    <strong>98%</strong>
                    <span>Повторные клиенты</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section achievements-section">
        <div className="container">
          <h2 className="section-title">Достижения и опыт</h2>
          
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <div className="achievement-icon">
                  {achievement.icon}
                </div>
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section philosophy-section">
        <div className="container">
          <h2 className="section-title">Моя философия</h2>
          <p className="section-subtitle">
            Принципы, которыми я руководствуюсь в работе
          </p>

          <div className="philosophy-grid">
            <div className="philosophy-card">
              <div className="philosophy-number">01</div>
              <h3>Естественная красота</h3>
              <p>
                Я верю, что настоящая красота - это не маска, а подчеркивание ваших природных данных. 
                Мой подход направлен на создание естественного, ухоженного образа.
              </p>
            </div>

            <div className="philosophy-card">
              <div className="philosophy-number">02</div>
              <h3>Качество превыше всего</h3>
              <p>
                Использую только проверенные, сертифицированные материалы премиум-класса. 
                Не иду на компромиссы, когда речь идет о безопасности и результате.
              </p>
            </div>

            <div className="philosophy-card">
              <div className="philosophy-number">03</div>
              <h3>Индивидуальный подход</h3>
              <p>
                Каждый клиент уникален, и я подбираю форму, изгиб и технику индивидуально, 
                учитывая ваши особенности и пожелания.
              </p>
            </div>

            <div className="philosophy-card">
              <div className="philosophy-number">04</div>
              <h3>Постоянное развитие</h3>
              <p>
                Регулярно обучаюсь новым техникам и следую актуальным трендам в индустрии красоты, 
                чтобы предлагать вам лучшее.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section certificates-section">
        <div className="container">
          <h2 className="section-title">Сертификаты и обучение</h2>
          <p className="section-subtitle">
            Подтверждение квалификации и постоянное совершенствование
          </p>

          <div className="certificates-grid">
            {certificates.map((cert) => (
              <div key={cert.id} className="certificate-card">
                <div 
                  className="certificate-placeholder" 
                  style={{ background: cert.gradient }}
                >
                  <span className="certificate-icon">{cert.icon}</span>
                </div>
                <p>{cert.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Доверьте свою красоту профессионалу</h2>
            <p>Запишитесь на процедуру и убедитесь в качестве моей работы</p>
            <Link to="/booking" className="btn btn-accent">
              Записаться онлайн
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

