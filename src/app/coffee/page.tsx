export default function CoffeePage() {
    return (
        <div className="container mx-auto py-12 px-4">
            <h1 className="text-4xl font-bold mb-8">Coffee Data Visualization</h1>
            <p className="text-lg text-gray-500 mb-8">Exploring patterns and insights in coffee brewing and consumption.</p>

            <div className="w-full h-96 bg-gray-100 rounded-xl border border-gray-200 flex flex-col items-center justify-center space-y-4">
                <svg className="w-16 h-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <p className="text-gray-500 font-medium">Interactive visualization coming soon</p>
            </div>
        </div>
    );
}
