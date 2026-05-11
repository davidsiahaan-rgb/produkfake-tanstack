import { Link, useParams } from "react-router-dom"
import { ImageContainer } from "../ui-element/ImageContainer"
import { DetailContainer } from "../ui-element/DetailContainer"
import { useQuery } from "@tanstack/react-query"
import { getAllProductDetailsAPI } from "../../services/product-service"

function iterate(rating){
    const elements = []
    const rate = Math.round(rating)
    for(let i=0; i<rate; i++){
        elements.push(<i className="fas fa-star filled"></i>)
    }
    for(let i=0; i<5-rate; i++){
        elements.push(<i className="fas fa-star"></i>)
    }
    return(<>{elements}</>)
}

export default function ProductDetail(){
    const {id} = useParams()
    
    const {data} = useQuery({
        queryKey: ['details', id],
        queryFn: () => getAllProductDetailsAPI(id),
        staleTime: 60000
    })
    
    return(<>
    <ImageContainer>
        <img src={data?.image}/>
    </ImageContainer>
    <DetailContainer>
        <div>
            <Link to={`/products`} className="back-link">Back to Product List</Link>
        </div>
        <div className="detail">
            <h1>{data?.title}</h1>
            <div className="price">$ {data?.price}</div>
            <div className="rate">
                <div>
                    {iterate(data?.rate)}
                </div>
            </div>
            <div className="count">
                <span>Total SOLD</span>
                <span>{data?.count} Unit(s)</span>
            </div>
            <div className="category">
                <span>CATEGORY</span>
                <span>{data?.category}</span>
            </div>
            <div className="description">
                <h3>DESCRIPTION</h3>
                <p>
                    {data?.description}
                </p>
            </div>
        </div>
    </DetailContainer>
    </>)
}