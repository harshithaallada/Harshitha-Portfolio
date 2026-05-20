import { FaGithub, FaReact, FaPython } from "react-icons/fa";

import {
SiFlask,
SiMongodb,
SiPostman
} from "react-icons/si";

function Projects(){

const projects=[

{
title:"MovieLand",

desc:
"MovieLand is a movie search application developed using React with real-time data from OMDb API. It supports dynamic search, reusable components and efficient state handling.",

github:"https://github.com/harshithaallada/Movieland",

icons:[
<FaReact color="#61DAFB"/>
]

},

{
title:"CommoShield",

desc:
"CommoShield is an AI based moderation system built using Flask for filtering harmful content and improving social media safety.",

github:"https://github.com/harshithaallada/AI---Commoshield",

icons:[

<FaPython color="#3776AB"/>,

<SiFlask color="#FFFFFF"/>,

<SiMongodb color="#47A248"/>,

<SiPostman color="#FF6C37"/>

]

}

];

return(

<section
id="projects"
className="projects"
>

<p className="tag">

PROJECTS

</p>

<h2>

Featured Projects

</h2>

<div className="project-grid">

{

projects.map(
(project,index)=>(

<div
key={index}
className="project-card"
>

<h3>

{project.title}

</h3>

<div className="project-icons">

{

project.icons.map(
(icon,i)=>(

<span
key={i}
className="project-skill-icon"
>

{icon}

</span>

))

}

</div>

<p>

{project.desc}

</p>

<a
href={project.github}
target="_blank"
rel="noreferrer"
className="github-btn"
>

<FaGithub/>

View Project

</a>

</div>

))

}

</div>

</section>

)

}

export default Projects;