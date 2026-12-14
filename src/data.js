// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: 'Vanthana R', title: 'Software Developer Fresher',
  location: 'Bengaluru, Karnataka, India', email: 'vanthanaravi.r@gmail.com', phone: '9790147208',
  linkedin: 'https://linkedin.com/in/vanthana-r', github: 'https://github.com/Vanthana208',
  tagline: 'Turning Ideas Into Interactive Digital Experiences.',
  intro: 'I am a B.Tech Information Technology graduate passionate about software development, web technologies and building practical solutions. I enjoy learning new technologies and creating responsive, user-friendly applications.',
  heroText: 'B.Tech Information Technology graduate passionate about building responsive web applications and practical software solutions.',
}
export const nav = ['Home','About','Skills','Experience','Education','Projects','Resume','Contact']
export const about = [
  ['Degree','B.Tech Information Technology'],['College','Nehru Institute of Engineering and Technology'],
  ['Graduation','2026'],
  // CHECK: your resume says CGPA 8.1 but your brief says 8.21. Use the correct one:
  ['CGPA','8.21'],['Location','Bengaluru, India'],['Languages','English, Tamil'],
]
export const skills = [
  { group:'Frontend', items:['HTML5','CSS3','JavaScript','ReactJS'] },
  { group:'Programming Languages', items:['Java','Python'] },
  { group:'Backend', items:['Flask'] },
  { group:'Database', items:['MySQL','SQL'] },
  { group:'Core Concepts', items:['Object-Oriented Programming','DBMS'] },
  { group:'Tools', items:['Git','GitHub','Visual Studio Code'] },
  { group:'Currently Learning', items:['Data Structures and Algorithms (DSA)','Spring Boot'], learning:true },
]
export const experience = {
  // CHECK: your resume says "Vannam Design Hub, Coimbatore". Change company here if needed.
  role:'Web Developer Intern', company:'Vannam Design Hub', duration:'1 Month',
  points:['Developed responsive web pages using HTML, CSS and JavaScript.','Worked on website layouts, styling and frontend development.','Gained practical experience in creating user-friendly web interfaces.'],
}
export const education = [
  { degree:'B.Tech – Information Technology', school:'Nehru Institute of Engineering and Technology, Coimbatore', year:'2026', score:'CGPA: 8.21', main:true },
  { degree:'12th Standard', school:'Jayam Vidhyalaya Matric Higher Secondary School', year:'2022', score:'Percentage: 79%' },
  { degree:'10th Standard', school:'Jayam Vidhyalaya Matric Higher Secondary School', year:'2020', score:'Percentage: 88%' },
]
export const projects = [
  { title:'E-Governance Complaint Tracking System',
    desc:'An online platform that allows citizens to submit and track civic complaints while helping departments manage complaints efficiently.',
    tech:['Python','Flask','MySQL','HTML','CSS','JavaScript'],
    features:['Complaint submission','Complaint tracking','Department-wise management','Image uploads','Status tracking','Duplicate complaint prevention','Multilingual support','Admin dashboard'],
    demo:'https://civic-complaint-system-final.onrender.com/', github:null },
  { title:'Personal Web Development Portfolio',
    desc:'A personal portfolio website designed to showcase my technical skills, projects and professional background.',
    tech:['HTML','CSS','ReactJS'], features:[],
    demo:'https://vanthana-portfolio.netlify.app/', github:'https://github.com/Vanthana208/vanthana-portfolio' },
]
