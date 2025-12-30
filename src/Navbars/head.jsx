import './head.css';
import Image from '../assets/icon.png';
import Img from '../assets/cart.png';


export default function Head() {
    return(
        <>
        <div className='container'>
        <div className='heading'>
            <h1 className='head'>Furni</h1>
        
        <div className='navbars'> 
            <a href="#" className='buttons'>Home</a>
            <a href="#" className='buttons'>Aboutus</a>
            <a href="#" className='buttons'>Services</a>
            <a href="#" className='buttons'>Blog</a>
            <a href="#" className='buttons'>Contactus</a>
        </div>

        <div className='png'>
            <img src={Image} className='image'/>
            <img src={Img} className='image'/>
        </div>
        </div>
        </div>
        </>
    )
}

    
