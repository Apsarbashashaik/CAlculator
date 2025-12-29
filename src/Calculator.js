import { useState } from 'react'
import Keypad from './Keypad'
function Calculator()
{
   let [cvalue,update]=useState("")
   function UserHandler(val)
   {
    update(cvalue+val)
   }
   function UserEqual()
   {
    let eq=eval(cvalue)
    update(eq)
   }
   function HandleClear()
   {
    update("")
   }
   function Userclear()
   {
    let newvalue=cvalue.slice(0,-1)
    update(newvalue)
   }
    return(
        <div>
        <input type="text"value={cvalue}></input>
        <Keypad UserHandler={UserHandler} UserEqual={UserEqual} HandleClear={HandleClear} Userclear={Userclear}/>
        </div>
    )
}
export default Calculator