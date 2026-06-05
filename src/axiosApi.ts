import axios from "axios";

const axiosApi = axios.create({
    baseURL: "https://postsapi-dk-default-rtdb.europe-west1.firebasedatabase.app"
})

export default axiosApi