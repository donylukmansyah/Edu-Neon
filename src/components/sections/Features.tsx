export function Features() {
    const features = [
        {
            icon: "smart_toy",
            title: "AI-Powered Tutors",
            description: "Get instant feedback and personalized guidance 24/7 from our advanced AI models."
        },
        {
            icon: "wifi_off",
            title: "Offline Mode Access",
            description: "Download courses and learn on the go without worrying about internet connection."
        },
        {
            icon: "monitoring",
            title: "Real-time Analytics",
            description: "Track your progress with detailed performance insights and skill gap analysis."
        },
        {
            icon: "groups",
            title: "Community Hub",
            description: "Connect with fellow learners, share notes, and find mentors worldwide."
        }
    ];

    return (
        <section className="py-24 bg-surface-darker relative">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Discover the Power of EduNeon</h2>
                    <p className="mt-4 text-lg text-gray-400">Experience a new era of education with tools built for your success.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div key={index} className="group relative rounded-2xl border border-white/5 bg-surface-dark p-6 transition-all hover:border-primary/50 hover:bg-surface-dark/80 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5">
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors">
                                <span className="material-symbols-outlined">{feature.icon}</span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
