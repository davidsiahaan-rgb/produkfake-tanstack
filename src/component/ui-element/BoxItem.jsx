import {styled} from 'styled-components';

export const BoxItem = styled.div`
    background-color: white;
    border-radius: 6px;
    border:solid 1px #bdc3c7;
    box-shadow: 0 4px 8px 0 #bdc3c7;
    display: flex;
    flex-flow: column;
    justify-content: space-between;

    & .screen{
    overflow: hidden;
    height: 168px;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
    }

    & img{
    display: inline-block;
    height: 100px;
    line-height: 150px;
    }

    & .info{
    padding: 0 15px;
    font-size: 14px;
    text-align: center;
    }

    & .name{
    font-weight: bold;
    font-size: 12px;
    height: 28px;
    overflow: hidden;
    }

    & .rate-and-count{
    display: flex;
    gap:5px;
    margin: 10px 0;
    justify-content: center;
    }

    & .rate .filled{
    color:#f39c12;
    }

    & .price{
    font-weight: bold;
    color:#1e90ff;
    }

    & .link-container{
    padding: 5px;
    }

    & a{
    display: block;
    background-color: #546de5;
    color:white;
    border-radius: 6px;
    text-align: center;
    padding: 8px 0;
    font-size: 14px;
    }
`