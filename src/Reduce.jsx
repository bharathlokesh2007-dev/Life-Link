import {useReducer} from "react";
function Oggy(State , action)
{
   switch (action.type) {
    case "increment":
        return {
            count:State.count+1
        };
    case "decrement":
        return {
            count:State.count-1
        };
    default:
        return State;
   } 
}
function Jack()
{
    const [State , dispatch]=useReducer(Oggy , {count:0});
    return (
        <>
            <h1>{State.count}</h1>
            <button onClick={()=>dispatch(
                {
                    type:"increment"
                }
            )}>
                Increment
            </button>
               <button onClick={()=>dispatch(
                {
                    type:"decrement"
                }
            )}>
                Decrement
            </button>
        </>
    );
}
export default Jack;
