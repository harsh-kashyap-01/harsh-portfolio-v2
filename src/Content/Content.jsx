
import './Content.css'
import ClickSound from '../../sound/keypress-001.wav'
import { useEffect } from 'react';


function Content(){

const play_sound = () => {
    const audio = new Audio(ClickSound);
    audio.play()
}



    return(

<main className='content_container'>

<button className='project_button' onClick={play_sound}>
    project1
</button>

<button className='project_button' onClick={play_sound}>
    project1
</button>

<button className='project_button' onClick={play_sound}>
    project1
</button>

<button className='project_button' onClick={play_sound}>
    project1
</button>

</main>

    );
}

export default Content