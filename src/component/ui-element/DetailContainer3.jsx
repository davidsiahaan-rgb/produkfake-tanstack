import {styled} from 'styled-components';

export const DetailContainer3 = styled.div`
    display: flex;
    justify-content: space-between;
    border-bottom: solid 1px #bdc3c7;
    margin-bottom: 20px;
    padding: 20px 0 10px 0;

    &:last-child{
    margin-bottom: 0;
    padding-bottom: 10px;
    border-bottom: none;
    }

    & .left{
    display: flex;
    }

    & .image-container{
    width: 100px;
    height: 90px;
    text-align: center;
    overflow: hidden;
    }

    & img{
    height: 70px;
    }

    & .product-info{
    font-size: 14px;
    width: 390px;
    }

    & .product-name{
    margin-bottom: 10px;
    }

    & .product-name a{
    font-weight: bold;
    color:#1e90ff;
    }

    & .quantity span, .unit-price span{
    font-weight: bold;
    margin-left: 5px;
    }

    & .total-price{
    color:#546de5;
    }
`