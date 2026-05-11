import UserRow from "./UserRow"
import { Outlet } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { getAllUsersAPI } from "../../services/user-service"


export default function UserList(){
    const {data} = useQuery({
        queryKey: ['users'],
        queryFn: () => getAllUsersAPI(),
        staleTime: 60000
    })

    function iterate(users){
    const elements = []
        for(let user of users){
            const {id, name:{firstname, lastname}, username, email} = user
            elements.push(<UserRow key={id} id={id} firstname={firstname} lastname={lastname} username={username} email={email}></UserRow>)  
        }
        return(<>{elements}</>)
    }

    const getContent = () => {
        if (data){
            return(<>{iterate(data)}</>)
        }
    }
    
    return(<>
        <div>
            {getContent()}
        </div>
        <div>
            <Outlet></Outlet>
        </div>
    </>)
}