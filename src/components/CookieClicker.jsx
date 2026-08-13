import { useState } from 'react';
import styles from './styles/CookieClicker.module.css';

const CookieClicker = () => {
    const [count, setCount] = useState(0)
    const handleClick = ()=>{
        setCount((prev)=>prev+1);
    }
  return (
    <div className={styles.card}>
        
    <h2>Dit poeng er: {count}</h2>
     <button onClick={handleClick} className={styles.btn}>
    <img 
    className={styles.btnImg} 
        src="cookie-1.png"
        alt="Image of a Cookie"
    />
</button>
</div>
  )
}

export default CookieClicker