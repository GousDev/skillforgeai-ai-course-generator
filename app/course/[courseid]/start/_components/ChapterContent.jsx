
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react'
import ReactMarkdown from 'react-markdown'
import YouTube from 'react-youtube'
import { RiDashboardLine } from "react-icons/ri";


const opts = {
    height: '390',
    width: '640',
    playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 0,
    },
};

const ChapterContent = ({ chapter, content }) => {
    console.log(content?.content?.content)
    return (
        <div className='p-10'>
            <div className='flex justify-between'>
                <h1 className='text-2xl font-medium'>{chapter?.ChapterName}</h1>
                <Link href={'/dashboard'}>
                    <Button className='flex gap-2 items-center'><RiDashboardLine />Dashboard</Button>
                </Link>
            </div>
            <p className='text-md text-gray-600'>{chapter?.About}</p>

            {/* Video */}
            <div className='flex items-center justify-center my-6'>

                <YouTube
                    videoId={content?.videoId}
                    opts={opts}

                />
            </div>

            {/* Chapters Content */}
            <div>
                {content?.content?.content.map((item, index) => (
                    <div key={index} className='rounded-lg shadow mb-3 border p-5'>
                        <h2 className='font-medium text-xl'>{item.title}</h2>
                        <div className="text-gray-500">
                            <ReactMarkdown>
                                {item.explanation}
                            </ReactMarkdown>
                        </div>
                        {
                            item.code &&
                            <pre className='bg-black text-white p-2 mt-3 rounded-md'>
                                <code>
                                    {item.code}
                                </code>
                            </pre>
                        }
                    </div>
                ))
                }
            </div>

        </div>
    )
}

export default ChapterContent