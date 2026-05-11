import {styled} from 'styled-components';

export const DetailContainer2 = styled.div`
    background-color: white;
    margin-bottom: 8px;
    padding: 20px;
    box-sizing: border-box;
    border-radius: 6px;
    box-shadow: 0 4px 8px 0 #bdc3c7;

    & h3{
    font-size: 16px;
    margin:0 0 20px 0;
    }

    & h3 span{
    margin-left: 5px;
    }

    & .product-detail{
    display: flex;
    justify-content: space-between;
    border-bottom: solid 1px #bdc3c7;
    margin-bottom: 20px;
    padding: 20px 0 10px 0;
    }

    & .product-detail:last-child{
    margin-bottom: 0;
    padding-bottom: 10px;
    border-bottom: none;
    }

    & .product-detail .left{
    display: flex;
    }

    & .product-detail .image-container{
    width: 100px;
    height: 90px;
    text-align: center;
    overflow: hidden;
    }

    & .product-detail img{
    height: 70px;
    }

    & .product-detail .product-info{
    font-size: 14px;
    width: 390px;
    }

    & .product-detail .product-name{
    margin-bottom: 10px;
    }

    & .product-detail .product-name a{
    font-weight: bold;
    color:#1e90ff;
    }

    & .product-detail .quantity span, .product-detail .unit-price span{
    font-weight: bold;
    margin-left: 5px;
    }

    & .product-detail .total-price{
    color:#546de5;
    }
`