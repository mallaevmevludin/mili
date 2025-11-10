import { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  const galleryItems = [
    {
      id: 1,
      gradient: 'linear-gradient(135deg, #C9A9A6 0%, #E8D5C4 100%)',
      category: 'lashes',
      title: 'Ламинирование ресниц',
      description: 'Естественный объем и изгиб',
      icon: '👁️'
    },
    {
      id: 2,
      gradient: 'linear-gradient(135deg, #B8956A 0%, #C9A9A6 100%)',
      category: 'lashes',
      title: 'Ламинирование ресниц',
      description: 'Максимальный эффект',
      icon: '✨'
    },
    {
      id: 3,
      gradient: 'linear-gradient(135deg, #E8D5C4 0%, #B8956A 100%)',
      category: 'brows',
      title: 'Ламинирование бровей',
      description: 'Идеальная форма',
      icon: '💫'
    },
    {
      id: 4,
      gradient: 'linear-gradient(135deg, #8B7355 0%, #C9A9A6 100%)',
      category: 'brows',
      title: 'Ламинирование бровей',
      description: 'Естественная укладка',
      icon: '🌟'
    },
    {
      id: 5,
      gradient: 'linear-gradient(135deg, #C9A9A6 30%, #8B7355 100%)',
      category: 'lashes',
      title: 'Ламинирование ресниц',
      description: 'До и после процедуры',
      icon: '💎'
    },
    {
      id: 6,
      gradient: 'linear-gradient(135deg, #E8D5C4 0%, #8B7355 100%)',
      category: 'lashes',
      title: 'Ламинирование ресниц',
      description: 'Красивый изгиб',
      icon: '✨'
    },
    {
      id: 7,
      gradient: 'linear-gradient(135deg, #B8956A 20%, #E8D5C4 100%)',
      category: 'brows',
      title: 'Ламинирование бровей',
      description: 'Выразительные брови',
      icon: '🎀'
    },
    {
      id: 8,
      gradient: 'linear-gradient(135deg, #C9A9A6 0%, #B8956A 100%)',
      category: 'lashes',
      title: 'Ламинирование ресниц',
      description: 'Профессиональная работа',
      icon: '💫'
    },
    {
      id: 9,
      gradient: 'linear-gradient(135deg, #8B7355 0%, #E8D5C4 100%)',
      category: 'brows',
      title: 'Ламинирование бровей',
      description: 'Идеальная укладка',
      icon: '✨'
    },
    {
      id: 10,
      gradient: 'linear-gradient(135deg, #E8D5C4 40%, #C9A9A6 100%)',
      category: 'lashes',
      title: 'Ламинирование ресниц',
      description: 'Эффектный взгляд',
      icon: '👁️'
    },
    {
      id: 11,
      gradient: 'linear-gradient(135deg, #B8956A 0%, #C9A9A6 80%)',
      category: 'brows',
      title: 'Ламинирование бровей',
      description: 'Ухоженный вид',
      icon: '🌸'
    },
    {
      id: 12,
      gradient: 'linear-gradient(135deg, #C9A9A6 10%, #8B7355 90%)',
      category: 'lashes',
      title: 'Ламинирование ресниц',
      description: 'Долгосрочный результат',
      icon: '💎'
    }
  ];

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const openLightbox = (item) => {
    setSelectedImage(item);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % filteredItems.length;
    } else {
      newIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    }
    
    setSelectedImage(filteredItems[newIndex]);
  };

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <div className="container">
          <h1 className="fade-in-up">Галерея работ</h1>
          <p className="fade-in-up">Результаты наших процедур говорят сами за себя</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-filters">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Все работы
            </button>
            <button 
              className={`filter-btn ${filter === 'lashes' ? 'active' : ''}`}
              onClick={() => setFilter('lashes')}
            >
              Ресницы
            </button>
            <button 
              className={`filter-btn ${filter === 'brows' ? 'active' : ''}`}
              onClick={() => setFilter('brows')}
            >
              Брови
            </button>
          </div>

          <div className="gallery-grid">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="gallery-item"
                onClick={() => openLightbox(item)}
                style={{ background: item.gradient }}
              >
                <div className="gallery-placeholder-content">
                  <span className="gallery-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="gallery-item-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="gallery-note">
            <p>💡 Вы можете заменить эти блоки на реальные фотографии ваших работ</p>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <FaTimes />
          </button>
          
          <button 
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('prev');
            }}
          >
            <FaChevronLeft />
          </button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div 
              className="lightbox-image"
              style={{ background: selectedImage.gradient }}
            >
              <div className="gallery-placeholder-content">
                <span className="gallery-icon large">{selectedImage.icon}</span>
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
              </div>
            </div>
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>

          <button 
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('next');
            }}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Хотите такой же результат?</h2>
            <p>Запишитесь на процедуру прямо сейчас</p>
            <a href="/booking" className="btn btn-accent">
              Записаться онлайн
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
