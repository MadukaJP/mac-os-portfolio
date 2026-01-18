import React from 'react'
import useWindowStore from '../store/window';

const WindowControls = ({ target }) => {
 const { closeWindow, adjustWindow } = useWindowStore();
  return (
    <div id="window-controls" className="cursor-pointer">
     <div className='close' onClick={() => closeWindow(target)}/>
     <div className='minimize' onClick={() => adjustWindow(target, "min")}/>
     <div className='maximize'  onClick={() => adjustWindow(target, "max")}/>
    </div>
  )
}

export default WindowControls