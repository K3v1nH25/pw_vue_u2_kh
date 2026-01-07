import axios from 'axios'

const consumirAPI = async () => {
    const respuesta = axios.get('https://yesno.wtf/api').then(r => r.data);
    console.log(respuesta);
    return respuesta;

}

//funcion fachada
export async function consumirAPIFacade(){
    return await consumirAPI();
}