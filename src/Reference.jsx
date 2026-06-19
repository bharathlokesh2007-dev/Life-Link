import { useRef } from "react";
function Dev()
{
    const inputref = useRef();
    const Uber = ()=>{
        inputref.current.focus();       
    };
    return(
        <div>
            <label>Name:</label>
            <input ref={inputref} type="text"></input>
            <button onClick={Uber}>Submit</button>
        </div>
    );
}
export default Dev;