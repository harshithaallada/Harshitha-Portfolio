import { useState } from "react";

import {
FaPython,
FaReact,
FaGitAlt
} from "react-icons/fa";

import {
SiFlask,
SiMongodb,
SiMysql,
SiTailwindcss,
SiPostman
} from "react-icons/si";

function Skills(){

const [selected,setSelected]=useState(null);

const skills=[

{
icon:<FaPython color="#3776AB"/>,
name:"Python",

desc:
"Python is used for backend development, AI applications, automation and problem solving. I used Python in CommoShield and Flask based projects."
},

{
icon:<FaReact color="#61DAFB"/>,
name:"React",

desc:
"React is used for building responsive interfaces and reusable components. I used React in MovieLand and frontend projects."
},

{
icon:<SiFlask color="#FFFFFF"/>,
name:"Flask",

desc:
"Flask is a lightweight backend framework used for APIs and AI integration. I used Flask in CommoShield."
},

{
icon:<SiMongodb color="#47A248"/>,
name:"MongoDB",

desc:
"MongoDB stores application data using flexible document structure and is useful for full stack apps."
},

{
icon:<SiMysql color="#4479A1"/>,
name:"MySQL",

desc:
"MySQL is used for structured relational database management and queries."
},

{
icon:<SiTailwindcss color="#06B6D4"/>,
name:"Tailwind",

desc:
"Tailwind CSS helps create responsive and modern UI designs quickly."
},

{
icon:<FaGitAlt color="#F05032"/>,
name:"Git",

desc:
"Git is used for version control and project collaboration."
},

{
icon:<SiPostman color="#FF6C37"/>,
name:"Postman",

desc:
"Postman is used for API testing and request handling."
}

];

return(

<section
id="skills"
className="skills"
>

<p className="tag">

SKILLS

</p>

<h2>

Technologies I Use

</h2>

<div className="skills-row">

{

skills.map(
(skill,index)=>(

<div
key={index}
className="skill-logo-item"

onClick={()=>
setSelected(skill)
}
>

<div className="logo-icon">

{skill.icon}

</div>

<p>

{skill.name}

</p>

</div>

))

}

</div>

{

selected && (

<div className="skill-description">

<h3>

{selected.name}

</h3>

<p>

{selected.desc}

</p>

</div>

)

}

</section>

)

}

export default Skills;