import UserContext from "./context.js";
import Receive from "./Receive.jsx"
function Variant()
{
    return (
        <UserContext.Provider value="Roshan babu">
            <Receive></Receive>
        </UserContext.Provider>
    );
}
export default Variant;