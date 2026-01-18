import React from 'react'
import { WindowControls } from '.'

const WindowHeader = ({ target, children }) => {
    return (
        <div id="window-header">
            <WindowControls target={target} />
            <div 
                className={`${target}-header w-full flex items-center justify-between`}
            >
                {children}
            </div>
        </div>)
}

export default WindowHeader