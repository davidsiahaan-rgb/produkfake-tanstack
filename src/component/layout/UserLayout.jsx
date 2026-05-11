import { styled } from 'styled-components';
import { Link, Outlet } from 'react-router-dom';
import { NavigationBar } from '../ui-element/NavigationBar';


const UserMain = styled.main`
    width: 750px;
    margin: 140px auto 0 auto;

`

export default function UserLayout(){
    return(<>
    <NavigationBar>
        <div className='center'>
            <a className='active'>USERS</a>
            <h1>
                <strong>FAKE</strong> Products
            </h1>
            <Link to={'/products'}>PRODUCTS</Link>
        </div>
    </NavigationBar>
    <UserMain>
        <Outlet></Outlet>
    </UserMain>
    </>)
}