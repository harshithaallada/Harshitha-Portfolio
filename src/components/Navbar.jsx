import { useState } from "react";

function Navbar() {

const [active,setActive]=useState("about");

return(

<nav className="navbar">

<div className="logo">

Welcome

</div>

<ul className="nav-links">

<li>

<a
href="#about"
className={
active==="about"
? "active"
: ""
}
onClick={()=>
setActive("about")
}
>

About

</a>

</li>

<li>

<a
href="#skills"
className={
active==="skills"
? "active"
: ""
}
onClick={()=>
setActive("skills")
}
>

Skills

</a>

</li>

<li>

<a
href="#projects"
className={
active==="projects"
? "active"
: ""
}
onClick={()=>
setActive("projects")
}
>

Projects

</a>

</li>

<li>

<a
href="#contact"
className={
active==="contact"
? "active"
: ""
}
onClick={()=>
setActive("contact")
}
>

Contact

</a>

</li>

</ul>

</nav>

)

}

export default Navbar;