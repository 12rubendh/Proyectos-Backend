const axios = require("axios")

//objeto que tiene las promesas hacia las URL
const httpClientPlugin = {
    get: async (url) => {
        const { data } = await axios.get(url);
        return data;
    },

    // Este codigo es por si se requiere a futuro
    post: async (url, body) => {},
    put: async (url, body) => {},
    delete: async (url, body) => {},
}

module.exports = {
    http: httpClientPlugin, //se agrego un alias = http
}