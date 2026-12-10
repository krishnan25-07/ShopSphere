
import axios from 'axios';

const API = axios.create({
    baseURL: 'https://shopsphere-backend-rp7v.onrender.com/api'
});

export default API;
