import React, { useEffect } from 'react';
import { Briefcase, User, Mail, Smartphone, MapPin, Download, Github, Facebook, Zap } from 'lucide-react';
import './App.css';
const userData = {
  name: "Anna Marie G. Cabardo",
  title: "IT Student",
  bio: "A third-year IT student eager to learn and gain experience and knowledge. I possess skills like Web Design (HTML/CSS/JS), C#, and currently learning full Javasccript coding. ",
  email: "annacabardo10@email.com",
  phone: "+63 912 3456 789",
  location: "Lapu-Lapu City, Cebu, Philippines",
  facebook: "https://www.facebook.com/nnmrcbrd", 
  photoUrl: "profile.jpg",
  cvDownloadLink: "#", 
};

const projectsData = [
  {
    title: "Round-Robin CPU Scheduling System",
    description: "Developed a comprehensive online scheduling and resource management application using modern web standards. Features include dynamic time slot reservation and conflict resolution logic. Deployed live on Vercel.",
    tags: ["React", "Next.js", "Vercel", "JavaScript", "Scheduling Algorithm"],
    link: "https://round-robin-one.vercel.app",
    icon: Zap,
  },
];


/**
 * @param {{children: React.ReactNode, className: string}} props
 */
const Card = ({ children, className = '' }) => (
  <div className={`p-6 bg-white shadow-xl rounded-[2rem] transition-all duration-300 hover:shadow-2xl ${className}`}>
    {children}
  </div>
);

/**
 * @param {{children: React.ReactNode}} props
 */
const Tag = ({ children }) => (
  <span className="inline-block bg-rose-100 text-rose-700 text-xs font-semibold px-3 py-1 rounded-full mr-2 mb-2">
    {children}
  </span>
);


const Header = () => (
  <header className="p-4 md:p-6 sticky top-0 z-50 bg-pink-50/95 backdrop-blur-sm border-b border-rose-100">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <h1 className="text-2xl font-bold text-rose-600 font-serif">
        <a href="#home">{userData.name}</a>
      </h1>
      <nav className="hidden sm:flex space-x-6">
        {['About', 'Projects', 'Contact'].map(item => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-gray-700 hover:text-rose-600 transition-colors font-medium text-lg"
          >
            {item}
          </a>
        ))}
      </nav>
      <a
        href={userData.cvDownloadLink}
        className="hidden md:flex items-center space-x-2 bg-rose-500 text-white px-5 py-2 rounded-full hover:bg-rose-600 transition-colors shadow-lg shadow-rose-200"
      >
        <Download size={18} />
        <span className="font-semibold">Download CV</span>
      </a>
    </div>
  </header>
);

/**
 * @param {{icon: React.ElementType, text: string, link?: string}} props
 */
const InfoPill = ({ icon: Icon, text, link = '#' }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className={`flex items-center p-3 transition-transform duration-200 rounded-xl border border-rose-200 text-gray-700 ${link && link !== '#' ? 'hover:bg-rose-50 hover:border-rose-300' : ''}`}
  >
    <Icon size={18} className="text-rose-500 mr-3 shrink-0" />
    <span className="truncate text-sm font-medium">{text}</span>
  </a>
);

const AboutSection = () => (
  <section id="about" className="max-w-6xl mx-auto py-12 md:py-24 px-4">
    <Card className="bg-rose-100 p-6 md:p-12">
      <div className="grid md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-1 flex flex-col items-center p-6 bg-rose-300 rounded-[1.5rem] shadow-inner">
          <img
            src={userData.photoUrl}
            alt={userData.name}
            className="w-48 h-48 object-cover rounded-[50%] border-4 border-white shadow-lg mb-4"
          />
          <h2 className="text-2xl font-bold text-rose-900">{userData.name}</h2>
          <p className="text-rose-800 text-center">{userData.title}</p>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center space-x-3 text-rose-700 mb-4">
            <User size={24} className="text-rose-500" />
            <h3 className="text-3xl font-extrabold text-rose-800">About Me</h3>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">
            {userData.bio}
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <InfoPill icon={Mail} text={userData.email} link={`mailto:${userData.email}`} />
            <InfoPill icon={Smartphone} text={userData.phone} link={`tel:${userData.phone}`} />
            <InfoPill icon={MapPin} text={userData.location} link="#" />
            <InfoPill icon={Facebook} text="Facebook Profile" link={userData.facebook} />
          </div>
        </div>
      </div>
    </Card>
  </section>
);


const ProjectsSection = () => (
  <section id="projects" className="max-w-6xl mx-auto py-12 md:py-24 px-4">
    <h2 className="text-4xl font-extrabold text-center mb-12 text-rose-800">
      <Briefcase size={36} className="inline-block mr-3 text-rose-500" />
      Key Projects
    </h2>

    <div className="flex justify-center">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-lg md:max-w-none">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </div>
  </section>
);

/**
 * @param {{project: {title: string, description: string, tags: string[], link: string, icon: React.ElementType}}} props
 */
const ProjectCard = ({ project }) => (
  <Card className="flex flex-col h-full hover:scale-[1.02] max-w-xl mx-auto md:max-w-none">
    <div className="flex items-center mb-4">
      <div className="p-3 bg-rose-500 rounded-2xl text-white">
        <project.icon size={24} />
      </div>
      <h3 className="text-xl font-bold ml-4 text-rose-800">{project.title}</h3>
    </div>
    <p className="text-gray-600 mb-4 flex-grow">{project.description}</p>
    <div className="mt-4">
      {project.tags.map(tag => <Tag key={tag}>{tag}</Tag>)}
    </div>
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 text-rose-500 font-semibold hover:text-rose-700 transition-colors self-start"
    >
      View Live Project &rarr;
    </a>
  </Card>
);

/**
 * @param {{icon: React.ElementType, text: string, link?: string}} props
 */
const ContactDetail = ({ icon: Icon, text, link = '#' }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center space-x-4 text-rose-400"
  >
    <Icon size={24} className="text-rose-300" />
    <span className="font-medium text-lg">{text}</span>
  </a>
);


const ContactSection = () => (
  <section id="contact" className="max-w-6xl mx-auto py-12 md:py-24 px-4">
    <Card className="bg-rose-500 p-8 md:p-16 text-white">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-4xl text-rose-800 font-extrabold mb-4">Let's Connect</h2>
          <p className="text-rose-400 mb-6 text-lg">
            I'm currently seeking new opportunities and would love to hear about your team's needs. Send me a message or connect directly using the information below.
          </p>
          <div className="space-y-4">
            <ContactDetail icon={Mail} text={userData.email} link={`mailto:${userData.email}`} />
            <ContactDetail icon={Smartphone} text={userData.phone} link={`tel:${userData.phone}`} />
            <ContactDetail icon={Facebook} text="Facebook Profile" link={userData.facebook} />
          </div>
        </div>

        {/* Mock Contact Form / CTA Card */}
        <Card className="p-8 bg-white text-gray-800">
          <h3 className="text-2xl font-bold text-rose-800 mb-4">Send a Quick Note</h3>
          <p className="mb-6 text-gray-600">I will respond within 24 hours.</p>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" className="w-full p-3 rounded-xl border border-rose-200 focus:ring-rose-500 focus:border-rose-500 transition" required />
            <input type="email" placeholder="Your Email" className="w-full p-3 rounded-xl border border-rose-200 focus:ring-rose-500 focus:border-rose-500 transition" required />
            <textarea rows={4} placeholder="Your Message..." className="w-full p-3 rounded-xl border border-rose-200 focus:ring-rose-500 focus:border-rose-500 transition" required></textarea>
            <button type="submit" className="w-full bg-rose-500 text-white font-bold py-3 rounded-xl hover:bg-rose-600 transition-colors shadow-lg shadow-rose-300">
              Submit Message
            </button>
          </form>
        </Card>
      </div>
    </Card>
  </section>
);


const Footer = () => (
  <footer className="bg-rose-900 p-6 text-center text-rose-200">
    <p className="text-sm">&copy; {new Date().getFullYear()} {userData.name}. Designed with a soft, feminine aesthetic.</p>
  </footer>
);


// --- Main Application Component ---
const App = () => {
  useEffect(() => {
    // Smooth scrolling polyfill for navigation links
    const anchors = document.querySelectorAll('a[href^="#"]');

    /**
     * @param {Event} e 
     */
    const handleAnchorClick = (e) => {
        // We explicitly check if the currentTarget is an anchor element
        if (!(e.currentTarget instanceof HTMLAnchorElement)) return;
        
        e.preventDefault();
        
        const targetId = e.currentTarget.getAttribute('href');
        const targetElement = targetId ? document.querySelector(targetId) : null;
        const header = document.querySelector('header');

        if (targetElement instanceof HTMLElement) {
            const offset = (header instanceof HTMLElement) ? header.offsetHeight : 0;
            
            window.scrollTo({
                top: targetElement.offsetTop - offset,
                behavior: 'smooth'
            });
        }
    };
    
    // Add event listeners
    anchors.forEach(anchor => {
        // Cast to any to avoid strict type error regarding EventTarget compatibility
        anchor.addEventListener('click', handleAnchorClick);
    });

    // Cleanup function to remove event listeners on unmount
    return () => {
        anchors.forEach(anchor => {
            anchor.removeEventListener('click', handleAnchorClick);
        });
    };
  }, []);

  return (
    <div className="bg-pink-50 min-h-screen font-sans">
      <Header />
      <main>
        <div id="home" className="h-0" /> {/* Anchor for the sticky header to scroll to */}
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;