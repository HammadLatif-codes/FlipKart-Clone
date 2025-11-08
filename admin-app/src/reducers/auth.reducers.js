import { authConstants } from "../actions/constants"

const initState = {
    name : "Hammad"
}

export default (state = initState, actions) =>{
    console.log(actions)
    switch(actions.type){
        case authConstants.LOGIN_REQUEST:
            state = {
                 ...state,
                 ...actions.payload
            }
            break;                     
    }
    return state;
}