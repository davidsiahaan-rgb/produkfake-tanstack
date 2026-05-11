import { Link } from "react-router-dom"
import BaseButton from "../ui-element/BaseButton"
import { BoxList } from "../ui-element/BoxList"

export default function UserRow({id, firstname, lastname, username, email}){
    return(<>
    <BoxList>
         <div className="left">
                <div className="name">{firstname} {lastname}</div>
                <div className="username">
                    <span>username: </span>
                    <span>{username}</span>
                </div>
                <div className="email">
                    <span>email: </span>
                    <span>{email}</span>
                </div>
            </div>
            <div className="right">
                <BaseButton as={Link} to={`/users/contact/${id}`}>Contact</BaseButton>
                <BaseButton as={Link} to={`/users/cart/${id}`}>Cart</BaseButton>
            </div>
    </BoxList>
    </>)
}