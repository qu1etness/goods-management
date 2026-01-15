const baseUrl = "http://127.0.0.1:5000";


const productsConstants = {
    getProducts: '/products',
    getProductById: (id: number) => `/products/${id}`,
    addProduct: '/products',
    updateProduct: (id: number) => `/products/${id}`,
    deleteProduct: (id: number) => `/products/${id}`,
}


export { productsConstants, baseUrl }
