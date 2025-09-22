import {Link, useNavigate} from 'react-router-dom'
import styles from './LoginPage.module.css'
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import React, { useState } from 'react';
import { postLogin } from './service/service';

function Login() {
    const [eye, setEye] = useState(false);
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();

    const navigate = useNavigate()

    const eRef = React.useRef()
    const pRef = React.useRef()

    const onChangeInput = () => {
        setEmail(eRef.current.value)
        setPassword(pRef.current.value)
    }

    const handleLogin = () => {
        try {
            postLogin({ email, password }).then((res)=> localStorage.setItem('user', res.data.user.email))
            navigate("/")
        }catch (error) {
            console.log(error)
        }

    }

    return(
        <div className={styles.Login}>
            <h1>Вход</h1>
            <div className={styles.inputs}>
                <input placeholder="Введите ваш Email" ref={eRef} onChange={onChangeInput}/>
                <div className={styles.password}>
                    <input type={eye ? 'text' : 'password'} placeholder='Введите пароль' ref={pRef} onChange={onChangeInput}/>
                    {eye ? <FaRegEye className={styles.eye} onClick={()=> setEye(false)}/> : <FaRegEyeSlash className={styles.eye} onClick={()=> setEye(true)}/>}
                </div>
            </div>
            <button onClick={handleLogin}>Войти</button>
            <Link to={'/register'}>У меня еще нет аккаунта</Link>
        </div>
    )
}

export default Login;