import { Link } from 'react-router-dom';
import { FaCalendarAlt } from 'react-icons/fa';
import './FloatingBooking.css';

const FloatingBooking = () => {
  return (
    <Link to="/booking" className="floating-booking" aria-label="Записаться на процедуру">
      <FaCalendarAlt />
      <span>Записаться</span>
    </Link>
  );
};

export default FloatingBooking;

