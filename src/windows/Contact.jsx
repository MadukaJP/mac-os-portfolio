import React from 'react'
import {WindowHeader} from '../components'
import WindowWrapper from '../hoc/WindowWrapper'
import {socials} from '../constants'

const Contact = () => {
    return (<>
        <WindowHeader target="contact">
            <h2>Contact Me</h2>
        </WindowHeader>

        <div className='p-5 space-y-5'>
            <img src="/images/adrian.jpg" alt="Adrian" className='w-20 rounded-full'/>

            <h3>Let's Connect</h3>
            <p>Got an interesting project? I'd love to hear about it!</p>

            <ul> {
                socials.map(({
                    id,
                    text,
                    icon,
                    bg,
                    link
                }) => (<li key={id}
                    style={
                        {background: bg}
                }>
                    <a href={link}
                        target='_blank'
                        rel="noopener noreferrer"
                        title={text}>
                        <img src={icon}
                            alt={text}
                            className='size-5'/>
                    </a>
                    <p> {text}</p>
                </li>))
            } 
            </ul>
        </div>
    </>)
}

const ContactWindow = WindowWrapper(Contact, 'contact')

export default ContactWindow
