import styles from './MainPage.module.css'

function MainPage(){
    return(
        <div className={styles.MainPage}>
            <div className={styles.Center}>
                <img src="./assets/HappyFamily.svg" alt="Family" />
                <h1>Ваш дом - наша забота.</h1>
            </div>
            <div className={styles.Lower}>
                <h1>Строительство частных домов и коттеджей</h1>
                <p>Строительство малоэтажных домов, коттеджей, модульных конструкций, реализация и разработка различных индивидуальных проектов - наша главная задача. Грамотный подход к делу, использование современных технологий и ответственность застройщика. Мы поможем вам в выборе участка, подборке стройматериалов и оформим полный пакет документов, ведь ваш дом - наша забота!</p>
            </div>
        </div>
    )
}

export default MainPage;