import {
FaEnvelope,
FaLinkedin,
FaGithub,
FaPhone
} from "react-icons/fa";

function Contact(){

return(

<section
id="contact"
className="contact"
>

<p className="tag">

CONTACT

</p>

<h2>

Let's Build Something Amazing

</h2>

<p className="contact-text">

Open for internships,
frontend opportunities,
AI projects and collaborations.

</p>

<div className="contact-grid">

<a
href="mailto:harshithaallada@gmail.com"
className="contact-card"
>

<FaEnvelope className="contact-icon"/>

<h3>

Email

</h3>

<p>

harshithaallada@gmail.com

</p>

</a>

<a
href="https://www.linkedin.com/in/allada-harshitha-237b37353/"
target="_blank"
rel="noreferrer"
className="contact-card"
>

<FaLinkedin className="contact-icon"/>

<h3>

LinkedIn

</h3>

<p>

Connect Professionally

</p>

</a>

<a
href="https://github.com/harshithaallada"
target="_blank"
rel="noreferrer"
className="contact-card"
>

<FaGithub className="contact-icon"/>

<h3>

GitHub

</h3>

<p>

View Projects

</p>

</a>

<a
href="tel:+918897298149"
className="contact-card"
>

<FaPhone className="contact-icon"/>

<h3>

Phone

</h3>

<p>

+91 8897298149

</p>

</a>

</div>

</section>

)

}

export default Contact;