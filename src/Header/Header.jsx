
import './Header.css'
import sound from '../../sound/keypress-001.wav'
import { House, User, Folder, Mail } from "lucide-react";


function Header(){

const play_audio = () => {
    const audio = new Audio(sound);
    audio.play()
}

    return(

<header className='main_header'>
    <h1>Harsh Kashyap</h1>

    <div>
    <button onClick={play_audio}> <House size={20}/> Home</button>
    <button onClick={play_audio}> <Folder size={20}/> Project</button>
    <button onClick={play_audio}> <User size={20}/> About</button>
    <button onClick={play_audio}> <Mail size={20}/> Contact</button>
    </div>
</header>
    );
}

export default Header