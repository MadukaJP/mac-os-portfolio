import React from 'react'
import { FileText } from 'lucide-react'
import WindowWrappper from '../hoc/WindowWrappper'
import { WindowHeader } from '../components'
import useWindowStore from '../store/window'

const Text = () => {
    const textFile = useWindowStore((state) => state.windows.txtfile.data)

    const lines = Array.isArray(textFile?.description)
        ? textFile.description
        : Array.isArray(textFile?.content)
            ? textFile.content
            : [textFile?.description || textFile?.content || textFile?.text].filter(Boolean)

    return (
        <>
            <WindowHeader target="txtfile">
                <h2>{textFile?.name || 'Text File'}</h2>
            </WindowHeader>

            <article className='max-h-[65vh] overflow-y-auto p-4 space-y-4 cursor-default'>
                {
                    textFile?.subtitle && (
                        <p className='text-xs uppercase tracking-wider text-gray-500'>
                            {textFile.subtitle}
                        </p>
                    )
                }

                {
                    textFile?.image && (
                        <img
                            src={textFile.image}
                            alt={textFile.name || 'Text preview'}
                            className='w-full h-auto max-h-[45vh] object-contain rounded-lg bg-gray-100'
                        />
                    )
                }

                {
                    lines.length ? (
                        lines.map((line, index) => (
                            <p key={`${textFile?.id || textFile?.name || 'txt'}-${index}`} className='text-sm leading-relaxed text-gray-700'>
                                {line}
                            </p>
                        ))
                    ) : (
                        <p className='text-sm text-gray-500 flex items-center gap-2'>
                            <FileText size={16} />
                            No text content available for this file.
                        </p>
                    )
                }
            </article>
        </>
    )
}

const TextWindow = WindowWrappper(Text, 'txtfile')

export default TextWindow

