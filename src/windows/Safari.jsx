import React from 'react'
import WindowWrappper from '../hoc/WindowWrappper'
import {
    ChevronLeft,
    ChevronRight,
    PanelLeft,
    Search,
    Share,
    Plus,
    Copy,
    ShieldHalf,
    MoveRight
} from 'lucide-react'
import {WindowHeader} from '../components'
import {blogPosts} from '../constants'

const Safari = () => {
    return (
        <>
            <WindowHeader target="safari" className='safari-header'>
                <PanelLeft className='ml-10 icon'/>

                <div className='flex items-center gap-1 ml-5'>
                    <ChevronLeft className='icon'/>
                    <ChevronRight className='icon'/>
                </div>

                <div className='flex-1 flex-center gap-3'>
                    <ShieldHalf className='icon'/>

                    <div className='search'>
                        <Search className='icon'/>

                        <input type="text" className='flex-1' placeholder="Search or enter website name"/>

                    </div>
                </div>

                <div className='flex items-center gap-5'>
                    <Share className='icon'/>
                    <Plus className="icon"/>
                    <Copy className="icon"/>
                </div>
            </WindowHeader>

            <div className='blog'>
                <h2>My Developer Blog</h2>

                <div className='space-y-8'>
                    {
                    blogPosts.map(({
                        id,
                        image,
                        title,
                        date,
                        link
                    }) => (
                        <div key={id}
                            className='blog-post'>
                            <div className='col-span-2'>
                                <img src={image}
                                    alt={title}/>
                            </div>

                            <div className='content'>
                                <p>{date}</p>
                                <h3>{title}</h3>
                                <a href={link}
                                    target='_blank'
                                    rel="noopener noreferrer">
                                    Check out the full post
                                    <MoveRight className='icon-hover'/>
                                </a>
                            </div>
                        </div>
                    ))
                } </div>
            </div>
        </>
    )
}

const SafariWindow = WindowWrappper(Safari, 'safari')

export default SafariWindow;
