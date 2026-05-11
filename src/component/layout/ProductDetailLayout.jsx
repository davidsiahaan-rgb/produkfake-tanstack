import { styled } from 'styled-components';
import ProductDetail from '../product/ProductDetail';

const DetailLayout = styled.main`
    width: 70%;
    min-width: 800px;
    margin: 140px auto 0 auto;
    display:flex;
    background-color: white;
    border-radius: 6px;
    border:solid 1px #bdc3c7;
    box-shadow: 0 4px 8px 0 #bdc3c7;

`

export default function ProductDetailLayout() {
    return(<>
    <DetailLayout>
        <ProductDetail></ProductDetail>
    </DetailLayout>
    </>)
}