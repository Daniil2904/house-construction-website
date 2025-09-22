const GET_HOMES = 'GET_HOMES'

let initialState = {
    cardListPage: [],
}

function homeReducer(state = initialState, action) {
    switch(action.type){
        case GET_HOMES: {
            return {
                ...state,
                cardListPage: action.homes
                
            }
        }
        default:
            return state;
    }
}

export const getHomesActionCreater = (homes) => ({
    type: GET_HOMES,
    homes: homes,
})  
export default homeReducer;