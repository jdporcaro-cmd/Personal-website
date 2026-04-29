export default function AutomationPage() {
    return (
        <div className="container mx-auto py-12 px-4">
            <h1 className="text-4xl font-bold mb-8">Automation Projects</h1>
            <p className="text-lg text-gray-500 mb-8">Showcasing workflows, bots, and tools I&apos;ve built to save time.</p>

            <div className="space-y-6">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                        <h2 className="text-2xl font-semibold mb-2">Automation Project {item}</h2>
                        <p className="text-gray-600 mb-4">A brief description of this automation and the problem it solves.</p>
                        <div className="flex space-x-2">
                            <span className="px-3 py-1 bg-gray-100 text-sm rounded-full text-gray-600">Python</span>
                            <span className="px-3 py-1 bg-gray-100 text-sm rounded-full text-gray-600">APIs</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
