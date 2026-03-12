import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import { 
  FaBars,
  FaCodePullRequest,
  FaEnvelope,
  FaHospital,
  FaLinkedin,
  FaWhatsapp,
  FaXmark,
} from 'react-icons/fa6';
import { Link } from 'react-router-dom';

const Header = () => {
  const [ menu, setMenu ] = useState(false);

  const handleClick = () => {
    if (menu) {
        setMenu(false)
    } else {
        setMenu(true)
    }
  }

  return (
    <div>
      
      
      
    </div>
  )
}

export default Header
