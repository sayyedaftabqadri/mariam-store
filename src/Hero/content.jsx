import './content.css'
import Sofa from '../assets/pink sofa.png';

export default function Content() {
    return(
        <>
        <div className='head-content'>
            <h1 className='header'>
                Modern Interior
                <br />
                Design Studio
            </h1>
            <p className='para'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, illo.
                <br />
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, ea!
                <br />
                Lorem, ipsum.
            </p>
            <div className='btn'>
                <p className='bars'>Shop Now</p>
                <p className='bars'>Explore</p>
            </div>
            <img src={Sofa} className='couch'/>
        </div>
        <div className='green-sofa'>
             
        </div>
        </>
    )
}