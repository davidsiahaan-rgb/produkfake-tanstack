import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "./component/layout/MainLayout";
import UserContact from "./component/users/UserContact";
import UserLayout from "./component/layout/UserLayout";
import ProductLayout from "./component/layout/ProductLayout";
import ProductDetailLayout from "./component/layout/ProductDetailLayout";
import ProductMainLayout from "./component/layout/ProductMainLayout";
import UserList from "./component/users/UserList";
import UserCart from "./component/users/UserCart";
import UserCartLayout from "./component/layout/UserCartLayout";

const router = createBrowserRouter([
    {
        path:"/",
        element:<MainLayout></MainLayout>,
        children:[
            {
                index: true,
                 element: <Navigate to="/users" replace></Navigate>
            },
            {
                path: 'users',
                element: <UserLayout></UserLayout>,
                children:[
                    {
                        path: '',   
                        element: <UserList></UserList>,
                        children:[
                            {
                                path: 'contact/:id',
                                element: <UserContact></UserContact>
                            }
                        ]
                    },
                    {
                        path: 'cart/:userId',
                        element: <UserCartLayout></UserCartLayout>
                    }
                ]
            },
            {
                path: 'products',
                element: <ProductLayout></ProductLayout>,
                children:[
                    {
                        element: <ProductMainLayout></ProductMainLayout>,
                        index: true
                    }, 
                    {
                        path: 'details/:id',
                        element: <ProductDetailLayout></ProductDetailLayout>
                    }
                ]
            },
        ]
    }
])

export default router