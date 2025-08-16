import axios from 'axios';

//const accessToken=''
const authAxios=axios.create({
        
        baseURL:'http://localhost:8000'
        
})

export default authAxios;