import { SignUp } from '@clerk/nextjs'
import Image from 'next/image'

export default function Page() {
    return <><div className="flex h-screen w-full">
        <div className='w-full flex flex-col items-center justify-center'>
            <SignUp />
        </div>
        <div className="w-full hidden md:inline-block border-2">
            <Image className="h-full" src="/signup.jpg" alt="leftSideImage" width={900} height={100} />

        </div>
    </div></>
}