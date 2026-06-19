import { useState } from "react";
function AliBhai()
{
    const [name, getName] = useState("");
    return(
        <>
        <label>
            Name: <input type="text"
            onChange={(e)=>getName(e.target.value)}></input>
        </label>
        <h1>{name}</h1>
        </>
    );
}
function Master()
{
    const [sample, setName] = useState("Travel");
    return(
        <>
        <h1>{sample}</h1>
        <button style={{width:"fit-content"}}
            onDoubleClick={()=>setName("journey")}
        >Change</button>
        </>
    )
}
function Classic()
{
    const [count, setCount] = useState(10);
    return(
        <>
        <h1>count: {count}</h1>
        <button
        style={{width:"fit-content"}}
        onClick={()=>setCount(count + 1)}>
            Increase Count
        </button>
          <button
        style={{width:"fit-content"}}
        onClick={()=>setCount(count - 1)}>
            decrease Count
        </button>
        <Master></Master>
        <AliBhai></AliBhai>
        </>
    );
}
export default Classic;