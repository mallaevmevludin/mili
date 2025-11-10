import { FaWhatsapp, FaTelegram } from 'react-icons/fa';
import './SocialWidgets.css';

const SocialWidgets = () => {
  return (
    <div className="social-widgets">
      <a 
        href="https://wa.me/79282776077" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="social-widget whatsapp"
        aria-label="Написать в WhatsApp"
      >
        <FaWhatsapp />
      </a>
      <a 
        href="https://t.me/+79282776077" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="social-widget telegram"
        aria-label="Написать в Telegram"
      >
        <FaTelegram />
      </a>
    </div>
  );
};

export default SocialWidgets;

