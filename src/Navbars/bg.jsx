import './bg.css';
import image from '../assets/background.svg'
import Head from './head';
import Content from '../Hero/content';


export default function Bg() {
    return(
        <>
        <div className='background'>
           <img src={image} className='img'/>
        </div>
        <Head/>
        <Content/>
        
        </>
    )
}