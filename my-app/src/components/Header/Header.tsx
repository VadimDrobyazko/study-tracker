import React from 'react'
import styles from './Header.module.scss'
import {Link} from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <Link to="/login">Логин</Link>
    </header>
  )
}
export default Header
