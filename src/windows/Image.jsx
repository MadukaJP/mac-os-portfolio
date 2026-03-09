import React from 'react'
import { ImageOff } from 'lucide-react'
import WindowWrappper from '../hoc/WindowWrappper'
import { WindowHeader } from '../components'
import useWindowStore from '../store/window'

const Image = () => {
    const imageFile = useWindowStore((state) => state.windows.imgfile.data)
    const previewSrc = imageFile?.imageUrl || imageFile?.image || imageFile?.src

    return (
        <>
            <WindowHeader target="imgfile">
                <h2>{imageFile?.name || 'Image File'}</h2>
            </WindowHeader>

            <div className='preview'>
                {
                    previewSrc ? (
                        <img
                            src={previewSrc}
                            alt={imageFile?.name || 'Image preview'}
                        />
                    ) : (
                        <div className='h-72 flex items-center justify-center text-sm text-gray-500 gap-2'>
                            <ImageOff size={18} />
                            No image preview available.
                        </div>
                    )
                }
            </div>
        </>
    )
}

const ImageWindow = WindowWrappper(Image, 'imgfile')

export default ImageWindow
