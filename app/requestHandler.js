import axios from 'axios';

//const accessToken=''
const authAxios=axios.create({
        
        baseURL:'https://glam.enechawetshop.com'
        
})

export default authAxios;