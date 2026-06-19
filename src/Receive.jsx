import { useContext } from "react";
import UserContext from "./context.js";
function Luffy()
{
    const Ben = useContext(UserContext);
    return (
        <h1>{Ben}</h1>
    );
}
export default Luffy;