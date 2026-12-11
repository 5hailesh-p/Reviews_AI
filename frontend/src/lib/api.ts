import { api_base_url } from "./constant";

 

export const getPrice = async ()=>{

    console.log('Plans List fetched')
 
    return fetch(`${api_base_url}/plans/`)
        .then(res=>res.json())
        .catch(err=> console.log(err));
}