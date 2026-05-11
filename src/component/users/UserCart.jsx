import BaseButton from "../ui-element/BaseButton"
import { BoxList } from "../ui-element/BoxList"
import { Link, useParams } from "react-router-dom"
import UserCartRow from "./UserCartRow"
import { useQuery } from "@tanstack/react-query"
import { getCartByUserAPI, getUserCartNameAPI } from "../../services/cart-service"

export default function UserCart(){
    const {userId} = useParams()
    
    const {data:carts} = useQuery({
        queryKey: ['carts'],
        queryFn: () => getCartByUserAPI(userId),
        staleTime: 60000
    })

    const {data:header} = useQuery({
        queryKey: ['header', userId],
        queryFn: () => getUserCartNameAPI(userId),
        staleTime:60000
    })
    
    function iterate(carts){ 
        const elements = []
        for(let cart of carts){   
            if(cart.userId == userId){
                const {id, date, products} = cart 
                elements.push(<UserCartRow key={id} date={date} products={products}></UserCartRow>)
            }
        }
        return (<>{elements}</>)
    }

    const getContent = () => {
        if (carts) {
            return(<>{iterate(carts)}</>)
        }
    }

    return(<>
    <div>
        <BoxList>
            <div className="left">
                    <div className="name">{header?.firstname} {header?.lastname}</div>
                    <div className="username">
                        <span>username: </span>
                        <span>{header?.username}</span>
                    </div>
                    <div className="email">
                        <span>email: </span>
                        <span>{header?.email}</span>
                    </div>
                </div>
                <div className="right">
                    <BaseButton as={Link} to={`/users`}>Back</BaseButton>
                </div>
        </BoxList>
    </div>
    <div>
        {getContent()}
    </div>
    </>)
}