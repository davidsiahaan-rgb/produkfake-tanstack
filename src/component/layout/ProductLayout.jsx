import { NavigationBar } from '../ui-element/NavigationBar';
import { Link, Outlet } from 'react-router-dom';


export default function ProductLayout(){
    return(<>
    <NavigationBar>
        <div className='center'>
            <Link to={'/users'}>USERS</Link>
            <h1>
                <strong>FAKE</strong> Products
            </h1>
            <a className='active'>PRODUCTS</a>
        </div>
    </NavigationBar>
    <Outlet></Outlet>
    </>)
}