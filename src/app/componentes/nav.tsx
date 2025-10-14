import React from "react"
import Link from "next/link"

const Nav =()=> {

    const lista =[
{
    
link: "/",
texto: "Ir a inicio"

},

{
    
link: "/contacto",
texto: "Ir a contacto"

},

{
    
link: "/ejemplo",
texto: "Ir a ejemplo"

}

]

return(

<nav>

{lista.map ((item,index)=> <Link key={index} className="p-1 ml-5 mt-3 rounded-3xl bg-green-500" href={item.link}> {item.texto} </Link>)                
} 

</nav>
)
}

export default Nav




    
