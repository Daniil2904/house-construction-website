import { Link, NavLink, useNavigate } from 'react-router-dom';
import styles from './Header.module.css'

function Header(){
    const user = localStorage.getItem("user")
    const navigate = useNavigate()

    const logOut = () => {
        localStorage.removeItem("user")
        navigate("/register")
    }

    return(
        <>
            <div className={styles.Header}>
                <div className={styles.left}>
                    <img src="/assets/logo.svg" alt="" />
                    <h2>Славяновский Терем</h2>
                </div>
                <div className={styles.middle}>
                    <p>Опыт работы более 15 лет.</p>
                    <p>Строительство домов под ключ на территории Пермского края.</p>
                </div>
                <div className={styles.right}>
                    <img src="/assets/vk.svg" alt="vk" />
                    <img src="/assets/phone.svg" alt="phone" />
                    <button onClick={user != null ? logOut : () =>navigate("/register")}>{user != null ? 'Выйти' : 'Регистрация'}</button>
                </div>
            </div>
            <div className={styles.NavBar}>
                <ul>
                    <li><NavLink to="/">Главная</NavLink></li>
                    <li><NavLink to="/cards">Услуги</NavLink></li>
                    <li>Проекты</li>
                    <li>Отзывы</li>
                </ul>
            </div>
        </>
    )
};

export default Header;