import {api} from './../../../shared/api/api'
import { BASE_URL } from '../../../shared/const/const'

export const getHomes = () => {
    return api(BASE_URL).get('/home')
}

export const postHome = (payLoad) => {
    return api(BASE_URL).post('/home', payLoad)
}