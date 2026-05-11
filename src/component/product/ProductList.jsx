import ProductItem from "./ProductItem";
import { useQuery } from "@tanstack/react-query";
import { getAllProductsAPI } from "../../services/product-service";


export default function ProductList(){
    const {data} = useQuery({
        queryKey: ['products'],
        queryFn: () => getAllProductsAPI(),
        staleTime: 60000
    })

    function iterate (products) {
        const elements = []        
        for(let product of products){
            const {id, title, price, image, rating:{rate, count}} = product
            elements.push(<ProductItem key={id} id={id} img={image} name={title} rate={rate} price={price} count={count}></ProductItem>)
        }
        return(<>{elements}</>)
    }

    const getContent = () => {
        if(data){
            return(<>{iterate(data)}</>)
        }
    }
    
    return(<>{getContent()}</>)
}