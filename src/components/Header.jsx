
import { Link, useLocation } from 'react-router-dom';
import SocialIcon from './SocialIcon';

const Header = () => {

    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const getLinkClasses = (path) => {
        const baseClasses = "font-medium transition-all duration-300";
        if (isActive(path)) {
            return `${baseClasses} text-blue-400`;
        }
        return `${baseClasses} text-white hover:text-blue-400 hover:scale-110`; // Inactivo: con hover
    };

    return (
        <header className="bg-transparent backdrop-blur-sm sticky top-0 z-50">
            <nav className="px-2 py-4 mx-8">
                <div className="grid grid-cols-3 items-center">
                    <div className="flex justify-start">
                        <Link to="/" className={getLinkClasses("/")}>
                            Home
                        </Link>
                    </div>
                    <div className="flex gap-8 justify-center">
                        <Link 
                            to="/experience" 
                            className={getLinkClasses("/experience")}
                        >
                            Experience
                        </Link>
                        <Link 
                            to="/projects" 
                            className={getLinkClasses("/projects")}
                        >
                            Projects
                        </Link>
                        <Link 
                            to="/knowledge" 
                            className={getLinkClasses("/knowledge")}
                        >
                            Knowledge
                        </Link>
                    </div>
                    <div className="flex gap-4 justify-end">
                        <SocialIcon 
                            icon="github" 
                            href="https://github.com/BorisAngulo"
                            className="text-white hover:scale-120 transition-transform duration-300"
                        />  
                        <SocialIcon 
                            icon="linkedin" 
                            href="https://linkedin.com/in/BorisAngulo"
                            className="text-white hover:scale-120 transition-transform duration-300"
                        />  
                        <SocialIcon 
                            icon="email" 
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=borisanthony03@gmail.com&su=Contacto%20desde%20Portfolio&body=Hola%20Boris,%0D%0A%0D%0AMe%20interesa%20contactarte%20para.."
                            className="text-white hover:scale-120 transition-transform duration-300"
                        /> 
                        
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;