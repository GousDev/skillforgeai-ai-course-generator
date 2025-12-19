export default function Loading() {
    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600"></div>
            <p className="ml-4 text-lg font-medium text-gray-700">Loading course...</p>
        </div>
    );
}
