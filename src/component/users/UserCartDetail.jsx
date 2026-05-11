import { DetailContainer3 } from "../ui-element/DetailContainer3";
import { getProductCartNameAPI } from "../../services/cart-service"
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";


export default function UserCartDetail({id, quantity}){
    const {data} = useQuery({
        queryKey: ['item', id],
        queryFn: () => getProductCartNameAPI(id),
        staleTime: 60000
    })
    
    return(<>
    <DetailContainer3>
        <div className="left">
                <div className="image-container">
                    <img src={data?.image}/>
                </div>
                <div className="product-info">
                    <div className="product-name">
                        <Link to={`/products/details/${id}`}>{data?.title}</Link>
                    </div>
                    <div className="quantity">Qty: <span>{quantity}</span></div>
                    <div className="unit-price">Unit Price: $<span>{data?.price}</span></div>
                </div>
            </div>
            <div className="total-price">
                Total: <span>$ {quantity*data?.price}</span>
            </div>
    </DetailContainer3>
    </>)
}