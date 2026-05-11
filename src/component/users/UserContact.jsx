import ReactDOM from "react-dom"
import ModalDialog from "../ui-element/ModalDialog"
import BaseButton from "../ui-element/BaseButton"
import { Link, useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { getUserContactAPI } from "../../services/user-service"

export default function UserContact(){
    const {id} = useParams()
    const {data} = useQuery({
        queryKey: ['contact', id],
        queryFn: () => getUserContactAPI(id),
        staleTime: 60000
    })

    return ReactDOM.createPortal(<>
    <ModalDialog>
        <header>
                <h2>{data?.firstname} {data?.lastname}</h2>
                <BaseButton as={Link} to={'/users'}>Close</BaseButton>
            </header>
            <table>
                <thead>
                    <tr>
                        <td> Phone </td>
                        <td>{data?.phone}</td>
                    </tr>
                    <tr>
                        <td>Email</td>
                        <td>{data?.email}</td>
                    </tr>
                </thead>
            </table>
            <fieldset>
                <legend>Address</legend>
                <table>
                    <tbody>
                        <tr>
                            <td>City</td>
                            <td>{data?.city}</td>
                        </tr>
                        <tr>
                            <td>Street</td>
                            <td>{data?.number} {data?.street}</td>
                        </tr>
                        <tr>
                            <td>Zipcode</td>
                            <td>{data?.zipcode}</td>
                        </tr>
                        <tr>
                            <td>Geolocation</td>
                            <td>{data?.lat}, {data?.long}</td>
                        </tr>
                    </tbody>
                </table>
            </fieldset>
    </ModalDialog>
    </>, document.getElementById("modal-root"))
}