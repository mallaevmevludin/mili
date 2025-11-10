import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaCheck, FaCalendarAlt, FaClock, FaUser, FaPhone, FaComment } from 'react-icons/fa';
import './Booking.css';

const Booking = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: null,
    time: '',
    name: '',
    phone: '',
    comment: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    {
      id: 'lashes',
      title: 'Ламинирование ресниц',
      price: '2500 ₽',
      duration: '1.5 часа',
      description: 'Естественный объем и изгиб',
      icon: '👁️'
    },
    {
      id: 'brows',
      title: 'Ламинирование бровей',
      price: '2000 ₽',
      duration: '1 час',
      description: 'Идеальная форма и укладка',
      icon: '✨'
    },
    {
      id: 'complex',
      title: 'Комплекс: ресницы + брови',
      price: '4000 ₽',
      duration: '2.5 часа',
      description: 'Экономия 500 рублей',
      popular: true,
      icon: '💎'
    }
  ];

  const timeSlots = [
    '09:00', '10:30', '12:00', '13:30', 
    '15:00', '16:30', '18:00', '19:30'
  ];

  const handleServiceSelect = (serviceId) => {
    setFormData({ ...formData, service: serviceId });
  };

  const handleDateChange = (date) => {
    setFormData({ ...formData, date: date });
  };

  const handleTimeSelect = (time) => {
    setFormData({ ...formData, time: time });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    setStep(step + 1);
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handlePrevStep = () => {
    setStep(step - 1);
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const newBooking = {
      ...formData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedService = services.find(s => s.id === formData.service);

  const isStep1Valid = formData.service !== '';
  const isStep2Valid = formData.date !== null && formData.time !== '';
  const isStep3Valid = formData.name.trim() !== '' && formData.phone.trim() !== '';

  if (isSubmitted) {
    return (
      <div className="booking-page">
        <section className="booking-success-section">
          <div className="container">
            <div className="success-card">
              <div className="success-icon-wrapper">
                <div className="success-icon">
                  <FaCheck />
                </div>
              </div>
              
              <h1>Запись успешно создана!</h1>
              <p className="success-subtitle">Спасибо за вашу запись, {formData.name}!</p>
              
              <div className="booking-summary-success">
                <h3>Детали вашей записи:</h3>
                <div className="summary-grid">
                  <div className="summary-item-success">
                    <span className="summary-label">Услуга:</span>
                    <strong>{selectedService?.title}</strong>
                  </div>
                  <div className="summary-item-success">
                    <span className="summary-label">Дата:</span>
                    <strong>{formData.date?.toLocaleDateString('ru-RU', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}</strong>
                  </div>
                  <div className="summary-item-success">
                    <span className="summary-label">Время:</span>
                    <strong>{formData.time}</strong>
                  </div>
                  <div className="summary-item-success">
                    <span className="summary-label">Телефон:</span>
                    <strong>{formData.phone}</strong>
                  </div>
                  <div className="summary-item-success">
                    <span className="summary-label">Стоимость:</span>
                    <strong className="price-highlight">{selectedService?.price}</strong>
                  </div>
                </div>
              </div>
              
              <div className="success-message">
                <p>✅ Я свяжусь с вами в ближайшее время для подтверждения записи</p>
                <p>📱 Ожидайте звонок или сообщение в мессенджер</p>
              </div>
              
              <div className="success-actions">
                <a href="/" className="btn btn-accent">Вернуться на главную</a>
                <button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setStep(1);
                    setFormData({
                      service: '',
                      date: null,
                      time: '',
                      name: '',
                      phone: '',
                      comment: ''
                    });
                  }} 
                  className="btn btn-outline-dark"
                >
                  Новая запись
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <section className="booking-hero-new">
        <div className="container">
          <h1>Онлайн-запись</h1>
          <p>Запишитесь на процедуру в три простых шага</p>
        </div>
      </section>

      <section className="booking-section">
        <div className="container">
          {/* Progress Bar */}
          <div className="booking-progress-new">
            <div className={`progress-item ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
              <div className="progress-circle">
                {step > 1 ? <FaCheck /> : '1'}
              </div>
              <span>Услуга</span>
            </div>
            <div className={`progress-connector ${step > 1 ? 'active' : ''}`}></div>
            <div className={`progress-item ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
              <div className="progress-circle">
                {step > 2 ? <FaCheck /> : '2'}
              </div>
              <span>Дата и время</span>
            </div>
            <div className={`progress-connector ${step > 2 ? 'active' : ''}`}></div>
            <div className={`progress-item ${step >= 3 ? 'active' : ''}`}>
              <div className="progress-circle">3</div>
              <span>Контакты</span>
            </div>
          </div>

          {/* Booking Form */}
          <div className="booking-form-container">
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <div className="booking-step-content">
                <h2>Выберите услугу</h2>
                <p className="step-description">Выберите процедуру, которая вам интересна</p>
                
                <div className="services-grid-booking">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className={`service-card-booking ${formData.service === service.id ? 'selected' : ''}`}
                      onClick={() => handleServiceSelect(service.id)}
                    >
                      {service.popular && <div className="service-badge">Популярное</div>}
                      <div className="service-icon-booking">{service.icon}</div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <div className="service-details-booking">
                        <div className="detail-item">
                          <FaClock />
                          <span>{service.duration}</span>
                        </div>
                        <div className="detail-price">{service.price}</div>
                      </div>
                      {formData.service === service.id && (
                        <div className="checkmark">
                          <FaCheck />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="step-navigation">
                  <button 
                    onClick={handleNextStep} 
                    disabled={!isStep1Valid}
                    className="btn btn-accent btn-large"
                  >
                    Продолжить
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className="booking-step-content">
                <h2>Выберите дату и время</h2>
                <p className="step-description">Укажите удобные для вас дату и время посещения</p>
                
                <div className="datetime-picker">
                  <div className="date-picker-section">
                    <div className="section-header">
                      <FaCalendarAlt />
                      <h3>Выберите дату</h3>
                    </div>
                    <DatePicker
                      selected={formData.date}
                      onChange={handleDateChange}
                      minDate={new Date()}
                      dateFormat="dd.MM.yyyy"
                      inline
                      locale="ru"
                      calendarClassName="custom-calendar"
                    />
                  </div>

                  <div className="time-picker-section">
                    <div className="section-header">
                      <FaClock />
                      <h3>Выберите время</h3>
                    </div>
                    <div className="time-grid">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          className={`time-button ${formData.time === time ? 'selected' : ''}`}
                          onClick={() => handleTimeSelect(time)}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                    {formData.time && (
                      <div className="selected-time-info">
                        ✓ Выбрано: {formData.time}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="step-navigation">
                  <button onClick={handlePrevStep} className="btn btn-outline-dark">
                    Назад
                  </button>
                  <button 
                    onClick={handleNextStep} 
                    disabled={!isStep2Valid}
                    className="btn btn-accent btn-large"
                  >
                    Продолжить
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Contact Info */}
            {step === 3 && (
              <div className="booking-step-content">
                <h2>Ваши контактные данные</h2>
                <p className="step-description">Заполните форму для завершения записи</p>
                
                <form onSubmit={handleSubmit} className="contact-form-booking">
                  <div className="form-grid">
                    <div className="form-field">
                      <label>
                        <FaUser />
                        <span>Ваше имя *</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Введите ваше имя"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label>
                        <FaPhone />
                        <span>Телефон *</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+7 (999) 999-99-99"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label>
                      <FaComment />
                      <span>Комментарий (необязательно)</span>
                    </label>
                    <textarea
                      name="comment"
                      value={formData.comment}
                      onChange={handleInputChange}
                      placeholder="Дополнительная информация или пожелания"
                      rows="4"
                    ></textarea>
                  </div>

                  {/* Summary Card */}
                  <div className="booking-summary-card">
                    <h3>Итоговая информация</h3>
                    <div className="summary-list">
                      <div className="summary-row">
                        <span>Услуга:</span>
                        <strong>{selectedService?.title}</strong>
                      </div>
                      <div className="summary-row">
                        <span>Дата:</span>
                        <strong>{formData.date?.toLocaleDateString('ru-RU', { 
                          day: 'numeric', 
                          month: 'long', 
                          year: 'numeric' 
                        })}</strong>
                      </div>
                      <div className="summary-row">
                        <span>Время:</span>
                        <strong>{formData.time}</strong>
                      </div>
                      <div className="summary-row">
                        <span>Длительность:</span>
                        <strong>{selectedService?.duration}</strong>
                      </div>
                      <div className="summary-row summary-row-total">
                        <span>Стоимость:</span>
                        <strong className="total-price">{selectedService?.price}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="step-navigation">
                    <button type="button" onClick={handlePrevStep} className="btn btn-outline-dark">
                      Назад
                    </button>
                    <button 
                      type="submit" 
                      disabled={!isStep3Valid}
                      className="btn btn-accent btn-large"
                    >
                      Подтвердить запись
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
