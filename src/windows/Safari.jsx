import React from 'react'
import WindowWrappper from '../hoc/WindowWrappper'
import { WindowControls } from '../components'
import { ChevronLeft, ChevronRight, PanelLeft, Search, Share, Plus, Copy, ShieldHalf } from 'lucide-react'
import { WindowHeader } from '../components'

const Safari = () => {
    return (
        <>
            <WindowHeader target="safari" id="window-header" className='safari-header'>
                <PanelLeft className='ml-10 icon' />

                <div className='flex items-center gap-1 ml-5'>
                    <ChevronLeft className='icon' />
                    <ChevronRight className='icon' />
                </div>

                <div className='flex-1 flex-center gap-3'>
                    <ShieldHalf className='icon' />

                    <div className='search'>
                        <Search className='icon' />

                        <input type="text" className='flex-1' placeholder="Search or enter website name" />

                    </div>
                </div>

                <div className='flex items-center gap-5'>
                    <Share className='icon' />
                    <Plus className="icon" />
                    <Copy className="icon" />
                </div>
            </WindowHeader>
        </>
    )
}

const SafariWindow = WindowWrappper(Safari, 'safari')

export default SafariWindow;