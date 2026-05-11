import {styled} from 'styled-components'

const ActionButton = styled.button`
    color: #1e90ff;
    display: inline-block;
    box-sizing: border-box;
    border: solid #1e90ff 1px;
    width: 90px;
    height: 30px;
    text-align: center;
    line-height: 30px;
    border-radius: 30px;
    margin-left: 4px;
    background-color: white;

    &:hover{
    background-color: #1e90ff;
    color:white;
    }
`

export default function BaseButton({children, ...props}){
    return(<>
    <ActionButton type='button' {...props}>{children}</ActionButton>
    </>)
}