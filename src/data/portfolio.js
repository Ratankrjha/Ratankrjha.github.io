export const profile = {
  email: 'ratankrjha.info@gmail.com',
  linkedin: 'https://linkedin.com/in/ratan-jha',
  github: 'https://github.com/Ratankrjha',
}

export const nav = ['Home', 'Skills', 'Projects', 'Education', 'Contact']



export const skills = [
  {
    title: 'Frontend Development',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    title: 'Backend Development',
    items: ['Java', 'Spring Boot', 'Hibernate', 'JPA', 'REST APIs'],
  },
  {
    title: 'Database Management',
    items: ['MySQL', 'SQL', 'MongoDB'],
  },
  {
    title: 'Development Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
]



// image: put a file in public/ and write '/name.png'
export const projects = [
  {
    name: 'Durga Mahadev Temple Website',
    description: 'A multi-page website with temple information, festival updates, PDF downloads, online reading and contact pages. Includes image sliders and announcements.',
    tech: ['React.js', 'React Router', 'JavaScript', 'CSS'],
    image: '/temple.png',
    github: 'https://github.com/Ratankrjha/mandir_website',
    live: 'https://mandir-website-xi.vercel.app/',
  },
  {
    name: 'Weather Forecast App',
    description: 'Shows real-time weather from a third-party REST API, with loading states and handling for slow or failed responses.',
    tech: ['JavaScript', 'REST API'],
    image: '/weather.png',
    github: 'https://github.com/Ratankrjha/weatherwise',
    live: 'https://weatherwiseforcast-three.vercel.app/',
  },
  
  {
    name: 'Personal Portfolio Website',
    description: 'A mobile-first site presenting projects, skills and contact details, built with semantic HTML for accessibility and SEO.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    image: '/portfolio.png',
     github: 'https://github.com/Ratankrjha/portfolio',
    live: 'https://portfolio-five-blond-joie323sup.vercel.app/',
  },
]
