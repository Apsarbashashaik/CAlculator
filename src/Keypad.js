import "./style.css"
function Keypad({UserHandler,UserEqual,HandleClear,Userclear})
{
    
    return(
        <div>
            <div id="row">
                <button onClick={()=>{UserHandler("7")}}>7</button>
                <button onClick={()=>{UserHandler("8")}}>8</button>
                <button onClick={()=>{UserHandler("9")}}>9</button>
                <button onClick={()=>{UserHandler("+")}}>+</button>
            </div>
            <div id="row">
                <button onClick={()=>{UserHandler("4")}}>4</button>
                <button onClick={()=>{UserHandler("5")}}>5</button>
                <button onClick={()=>{UserHandler("6")}}>6</button>
                <button onClick={()=>{UserHandler("-")}}>-</button>
            </div>
            <div id="row">
                <button onClick={()=>{UserHandler("1")}}>1</button>
                <button onClick={()=>{UserHandler("2")}}>2</button>
                <button onClick={()=>{UserHandler("3")}}>3</button>
              <button onClick={()=>{HandleClear()}}>del</button>
            </div>
            <div id="row">
                <button onClick={()=>{UserHandler("0")}}>0</button>
                <button onClick={()=>{UserHandler("/")}}>/</button>
                <button onClick={()=>{HandleClear()}}>c</button>
                <button onClick={()=>{UserEqual()}}>=</button>
             
            </div>
        </div>
    )
}
export default Keypad