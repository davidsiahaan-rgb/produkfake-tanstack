import {styled} from 'styled-components';

export const DetailContainer = styled.div`
    overflow: auto;
    padding: 0 30px;
    display: flex;
    flex-direction: column;
    justify-content: center;

    & .back-link{
    display: block;
    background-color: #546de5;
    font-size: 14px;
    font-weight: bold;
    color: white;
    border-radius: 6px;
    text-align: center;
    padding: 8px 0;
    }

    & h1{
    font-size: 24px;
    margin-top: 35px;
    margin-bottom: 10px;
    }

    & .price{
    color:#546de5;
    font-size: 20px;
    margin-bottom: 20px;
    }

    & .rate{
    display: flex;
    gap: 10px;
    font-size: 16px;
    margin-bottom: 10px;
    }

    & .filled{
    color:#f39c12;
    }

    & .count, .category{
    font-size: 14px;
    margin-bottom: 8px;
    }

    & .count span, .category span{
    display: inline-block;
    }

    & .count span:first-child, .category span:first-child{
    width: 85px;
    font-weight: bold;
    }

    & .description{
    margin-top: 30px;
    font-size: 16px;
    }

    & .description h3{
    margin: 0 0 8px 0;
    font-size: 14px;
    }

    & .description p{
    margin:0;
    }
`