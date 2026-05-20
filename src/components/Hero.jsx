import { motion } from "framer-motion";
import {
FaGithub,
FaLinkedin
} from "react-icons/fa";

function Hero(){

return(

<section className="hero">

<div className="blur1"></div>
<div className="blur2"></div>

<motion.div

className="hero-content"

initial={{
opacity:0,
y:80
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:1
}}

>

<p className="intro">

HELLO I'M

</p>

<h1 className="hero-name">

ALLADA

<span>

HARSHITHA

</span>

</h1>

<h2>

AI / ML Student • Frontend Developer

</h2>

<p className="desc">

Building modern applications
using React, Flask,
AI and full stack tools.

</p>

<div className="buttons">

<a
href="/Resume.pdf"
target="_blank"
rel="noreferrer noreferrer"
>

<button>

Resume

</button>

</a>

<a
href="#projects"
>

<button>

Projects

</button>

</a>

</div>

<div className="social">

<a
href="https://github.com/harshithaallada"
target="_blank"
rel="noreferrer"
>

<FaGithub/>

</a>

<a
href="https://www.linkedin.com/in/allada-harshitha-237b37353/"
target="_blank"
rel="noreferrer"
>

<FaLinkedin/>

</a>

</div>

</motion.div>

</section>

)

}

export default Hero;