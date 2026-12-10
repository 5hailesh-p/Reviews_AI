

const base_url = 'https://tq-qr-reviewer.onrender.com/api'

export const getPrice = async ()=>{

    console.log('Plans List fetched')
 
    return fetch(`${base_url}/plans/`)
        .then(res=>res.json())
        .catch(err=> console.log(err));
}