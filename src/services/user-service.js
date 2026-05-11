export const getAllUsersAPI = async() => {
    const promise = await fetch('https://fakestoreapi.com/users');
    const response = await promise.json();
    return response;
}

export const getUserContactAPI = async(id) => {
    const promise = await fetch(`https://fakestoreapi.com/users/${id}`);
    const {address:{geolocation:{lat, long}, city, street, number, zipcode}, email, name:{firstname, lastname}, phone} = await promise.json();
    return {firstname, lastname, phone, email, number, street, city, zipcode, lat, long};
}

