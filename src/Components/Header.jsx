import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header(){

const [appear, setAppear] = useState(false);




return(

<>



<nav className="w-full py-2 pr-10 flex-wrap bg-slate-900 flex justify-between items-center  ">

    {/* left side */}
    <div className="flex pl-20 tracking-wider py-1 text-gray-100 ">
            <h3 className=" text-xl">Devaprabhu</h3>
    </div>

{/* right side  */}
<div>

<ul className=" hidden pr-20 gap-5 py-1 md:flex justify-center items-center  ">
   
   <li  className="text-gray-100">
        <NavLink to="/">Home</NavLink>
    </li>
   
 
    
   


</ul>

{/* end of right div  */}
</div>

{/* icon */}
<button type="button" onClick={()=>setAppear(!appear)}  className="w-8 h-6 flex ml-10 cursor-pointer  md:hidden    flex-col  space-y-1">
    <span className="w-full block h-2  bg-black rounded"></span>
    <span className="w-full block h-2  bg-black rounded"></span>
    <span className="w-full block h-2  bg-black  rounded"></span>
</button>


{/* mobile responsive design */}
{appear && (

<ul className=" flex  w-full  flex-col  justify-center items-center gap-2">
    
    <li  className="dark:text-gray-100">
        <NavLink to="/">Home</NavLink>
    </li>

    <li className="dark:text-gray-100">
        <NavLink  to="/signin">Sign in</NavLink>
    </li>
    
    <li  className="dark:text-gray-100">
        <NavLink  to="/singup">Sign up</NavLink>
    </li>
    
    
    


</ul>


)}


{/* end of nav header */}
</nav>


</>

);

}