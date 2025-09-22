import React, { useEffect, useState } from 'react';
import styles from './CardsPage.module.css'
import Card from './components/Card/Card'
import { useDispatch, useSelector } from 'react-redux';
import { getHomes, postHome } from './service/service';
import { getHomesActionCreater } from '../../store/reducers/homeReducer';
import { withRedirect } from '../../HOC/HOC.jsx';

function CardsPage() {
    const selector = useSelector(
        (state) => state.homeReducerService.cardListPage
    );
    const dispatch = useDispatch();

    const [name, setName] = useState()
    const [desc, setDesc] = useState()

    const nameRef = React.useRef()
    const descRef = React.useRef()

    const onChangeHandler = () => {
        setName(nameRef.current.value)
        setDesc(descRef.current.value)
    }

    const postNewHomeHandler = async() => {
        const newHome = {
            name: name,
            desc: desc,
            img: './assets/home1.svg',
        }
        await postHome(newHome)
        await getHomes().then((res) => dispatch(getHomesActionCreater(res.data)))
        nameRef.current.value = ""
        descRef.current.value = ""
    }

    useEffect(()=> {
        getHomes().then((res) => dispatch(getHomesActionCreater(res.data)))
    }, [dispatch])


    return(
        <div className={styles.CardsPage}>
            <h2>Строительство коттеджей</h2>
            <div className={styles.inputs}>
                <input placeholder='Название...' ref={nameRef} onChange={onChangeHandler} />
                <input placeholder='Описание...' ref={descRef} onChange={onChangeHandler}/>
                <button onClick={postNewHomeHandler}>Отправить</button>
            </div>
            <div className={styles.cardList}>
                {selector.map((home) => (
                    <Card name={home.name} img={home.img} id={home.id}/>
                ))}
            </div>
            <h2>Строительные материалы</h2>
        </div>

    )
}

export default withRedirect(CardsPage);