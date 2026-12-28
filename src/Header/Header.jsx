
import './Header.css';
import sound from '../../sound/keypress-001.wav';
import { House, User, Folder, Mail } from 'lucide-react';

function Header({ activePage, setActivePage }) {

    const play_audio = () => {
        const audio = new Audio(sound);
        audio.play().catch(() => {});
    };

    const changePage = (page) => {
        setActivePage(page);
        play_audio();
    };

    return (
        <header className="main_header">
            <h1>Harsh Kashyap</h1>

            <div>
                <button
                    className={activePage === 'home' ? 'active' : ''}
                    onClick={() => changePage('home')}
                >
                    <House size={20} /> Home
                </button>

                <button
                    className={activePage === 'projects' ? 'active' : ''}
                    onClick={() => changePage('projects')}
                >
                    <Folder size={20} /> Project
                </button>

                <button
                    className={activePage === 'about' ? 'active' : ''}
                    onClick={() => changePage('about')}
                >
                    <User size={20} /> About
                </button>

                <button
                    className={activePage === 'contact' ? 'active' : ''}
                    onClick={() => changePage('contact')}
                >
                    <Mail size={20} /> Contact
                </button>
            </div>
        </header>
    );
}

export default Header;
