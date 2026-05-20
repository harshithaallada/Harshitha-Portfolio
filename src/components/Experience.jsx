function Experience(){

const exp=[

{
company:"NativeSoftTech",

role:"Front-End Web Development Intern",

year:"2024",

points:[

"Developed responsive user interfaces using React.js, HTML, CSS and JavaScript.",

"Built reusable components using React Hooks for efficient state management.",

"Integrated APIs and implemented dynamic rendering of application data.",

"Improved UI responsiveness across multiple screen sizes and devices.",

"Worked with component-based architecture and frontend optimization."

]

},

{
company:"Cognifyz Technologies",

role:"Web Developer Intern",

year:"2024",

points:[

"Developed modern web interfaces with responsive design principles.",

"Integrated REST APIs into frontend applications for real-time data handling.",

"Implemented authentication workflows using JWT and OAuth concepts.",

"Ensured cross-browser compatibility and mobile-first development.",

"Improved application usability through optimized UI interactions."

]

},

{
company:"Professional Certifications",

role:"Technical Learning Journey",

year:"2024 - Present",

points:[

"Completed CS50’s Introduction to Programming with Python from edX.",

"Finished 100 Days of Code Python Bootcamp for advanced Python concepts.",

"Studied Python Data Structures and Algorithms for problem solving skills.",

"Completed Machine Learning and Artificial Intelligence learning modules.",

"Strengthened AI, backend and software development fundamentals."

]

}

];

return(

<section
id="experience"
className="experience"
>

<p className="tag">

EXPERIENCE

</p>

<h2>

Professional Journey

</h2>

<div className="timeline-modern">

{

exp.map(
(item,index)=>(

<div
key={index}
className="timeline-item"
>

<div className="timeline-dot">

</div>

<div className="timeline-content">

<span className="exp-year">

{item.year}

</span>

<h3>

{item.company}

</h3>

<h4>

{item.role}

</h4>

<ul className="exp-list">

{

item.points.map(
(point,index)=>(

<li key={index}>

{point}

</li>

))

}

</ul>

</div>

</div>

))

}

</div>

</section>

)

}

export default Experience;