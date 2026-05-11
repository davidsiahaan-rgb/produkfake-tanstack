import { Link } from "react-router-dom";
import { BoxItem } from "../ui-element/BoxItem";

function iterate(rate){
    const elements = []
    const rating = Math.round(rate)
    for(let i=0; i<rating; i++){
        elements.push(<i className="fas fa-star filled"></i>)
    }
    for(let i=0; i<5-rating; i++){
        elements.push(<i className="fas fa-star"></i>)
    }
    return(<>{elements}</>)
}

export default function ProductItem({id, img, name, rate, count, price}){
    return(<>
    <BoxItem>
        <div className="screen">
                <img src={img}/>
            </div>
            <div className="info">
                <div className="name">{name}</div>
                <div className="rate-and-count">
                    <div className="rate">
                        {iterate(rate)}
                    </div>
                    <span className="count">({count})</span>
                </div>
                <div className="price">${price}</div>
            </div>
            <div className="link-container">
                <Link to={`/products/details/${id}`}>View Details</Link>
            </div>
    </BoxItem>
    </>)
}