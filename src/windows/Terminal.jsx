import React from 'react'
import WindowWrapper from '../hoc/WindowWrapper'
import { techStack } from '../constants'
import { Check, Flag } from 'lucide-react'
import { WindowHeader } from '../components'

const Terminal = () => {
     const stackCount = techStack.length;
    return (
        <>
            <WindowHeader target="terminal">
                <h2>Tech Stack</h2>
            </WindowHeader>

            <div className='techstack cursor-default'>
                <p>
                    <span className='font-bold'>
                        @jpmaduka
                    </span>{" "}
                    show tech stack
                </p>

                <div className='label'>
                    <p className='w-32'>Category</p>
                    <p>Technologies</p>
                </div>

                <ul className='content'>
                    {
                        techStack.map(({ category, items }) => (
                            <li className='flex'>
                                <Check className='check' size={20} />
                                <h3>{category}</h3>
                                <ul>
                                    {
                                        items.map((item, i) => (
                                            <li key={i}>
                                                {item}
                                                {i < item.length - 1 ? "," : ""}
                                            </li>
                                        ))
                                    }
                                </ul>
                            </li>
                        ))
                    }
                </ul>

                <div className='footnote'>
                    <p>
                        <Check size={20} /> {stackCount} of {stackCount} stacks loaded successfully (100%)
                    </p>

                    <p className='text-black dark:text-white'>
                        <Flag size={15} fill="black" />
                        Render time: 5ms
                    </p>
                </div>
            </div>
        </>

    )
}
const TerminalWIndow = WindowWrapper(Terminal, 'terminal')

export default TerminalWIndow