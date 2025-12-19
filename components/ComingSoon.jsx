
import Image from 'next/image';

const ComingSoon = () => {
    return (
        <div className="flex flex-col items-center  min-h-screen bg-white p-4">
            {/* Image Section  */}
            <div className="mb-8 bg-white" >
                <Image
                    src="/comingsoon.png"
                    alt="Vector illustration"
                    width={400}
                    height={200}
                    className="object-cover"
                />
            </div>

            {/* Text and Description Section */}
            <div className="text-center max-w-2xl">
                <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-4">
                    COMING SOON !
                </h1>
                <p className="text-xl text-gray-700 mb-4">
                    We're building something exciting. Stay tuned for the future of AI-powered interview preparation tools.
                </p>
                <p className="text-lg text-gray-600">
                    Our platform will help you get ready for the future of interviews with personalized and smart AI-powered preparation.
                </p>
            </div>
        </div>
    );
};

export default ComingSoon;
