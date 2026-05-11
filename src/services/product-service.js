export const getAllProductsAPI = async()=> {
    const promise = await fetch('https://fakestoreapi.com/products')
    const response = await promise.json()
    return response
}

export const getAllProductDetailsAPI = async (id)=> {
    const promise = await fetch(`https://fakestoreapi.com/products/${id}`)
    const {title, price, description, category, image, rating:{rate, count}} = await promise.json()
    return {title, price, description, category, image, rate, count}
}