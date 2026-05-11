import { DetailContainer2 } from "../ui-element/DetailContainer2";
import UserCartDetail from "./UserCartDetail";


export default function UserCartRow({date, products}) {
    const formatDate = new Date(date);

    function iterate(products){
        const elements =[]
        for(let product of products){
            const {productId, quantity} = product
            elements.push(<UserCartDetail key={productId} id={productId} quantity={quantity}></UserCartDetail>)
        }
        return(<>{elements}</>)
    }

    return(<>
    <DetailContainer2>
        <h3>
            DATE: <span>{formatDate.toLocaleDateString('id-ID')}</span>
        </h3>
        <div>
          {iterate(products)}  
        </div>
    </DetailContainer2>
    </>)
}