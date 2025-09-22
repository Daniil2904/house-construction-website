import styles from './NotFoundPage.module.css'
import { Link } from 'react-router-dom';
import { FaHome } from "react-icons/fa";

function NotFoundPage() {
    return(
        <div className={styles.wrapper}>
            <img src="./assets/404page.svg" alt="404" />
            <Link to={'/'}>
                На главную страницу
                <FaHome />
            </Link>
        </div>
    )
}

export default NotFoundPage;