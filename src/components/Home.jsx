
import './Home.css'


function Home(){

const style = {
    name:{
        color:"#71FF63"
    },
    name2:{
        color:"#F1FF30"
    },
    about:{
        color:"#838383"
    }
}


    return(
        <>
        <div className='home_container'>
            <h4 className='small_title'>
            Hey, I'm <span style={style.name}>Harsh</span> 👋
        </h4>
        <h1>
            I build things for the <span style={style.name2}>web</span>.
        </h1>
        <p style={style.about}>
            I'm a frontend developer who enjoys turning ideas into interactive websites and useful applications. I like experimenting with designs, learning new technologies, and bringing random ideas to life through code.
        </p>

        <div className='home_container_2'>
            <h1>STATUS</h1>
            <h3>Currently learning, building, and figuring things out.</h3>
        </div>
        </div>
        </>
    );
}

export default Home