import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <header className="relative isolate overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-32 bg-grid-pattern">
            {/* Glow Effect Behind */}
            <div className="absolute top-0 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px] opacity-50"></div>
            <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px] opacity-30"></div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
                    {/* Text Content */}
                    <div className="lg:col-span-6 flex flex-col gap-8 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary w-fit mx-auto lg:mx-0">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            New AI Courses Available
                        </div>
                        <h1 className="text-4xl font-black tracking-tighter text-white sm:text-6xl xl:text-7xl lg:leading-[1.1]">
                            Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-300 neon-text-glow">Learning</span> Experience
                        </h1>
                        <p className="text-lg leading-8 text-gray-400 max-w-2xl mx-auto lg:mx-0">
                            Unlock your potential with our expert-led courses. Designed for the modern learner, powered by AI, and accessible anywhere on our award-winning platform.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Button className="h-12 px-8 text-base font-bold bg-primary text-background-dark shadow-lg shadow-primary/25 hover:scale-105 hover:bg-[#0be050] transition-transform">
                                Get Started
                            </Button>
                            <Button variant="outline" className="h-12 px-8 text-base font-bold border-white/20 bg-white/5 text-white backdrop-blur hover:bg-white/10 hover:border-white/40 hover:text-white">
                                Explore Courses
                            </Button>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start text-gray-400 text-sm pt-4">
                            <div className="flex -space-x-2">
                                <div className="h-8 w-8 rounded-full border-2 border-background-dark bg-gray-500 bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCEe9VCf5tmHDWnULg9XJDVlz2ia6hESc6Z6z3r30UylqGWhjiVYScRXMQ9mxc3McUYrQFhgi2JB6MMPbmPPJ0g5Ma26nu8xwpV0BHEoBCKEx_J8os4EW73tIgGpKQi3g-g-OxZ-nRHLL3VVV561WQNWbwBpD9tQndD7yMwdNymEforiMZoc4IQGj8ptvdBLj-9YukFneEVTDh7e332uE1_R3Gloe5-s4tQJic-vREg4YAKZG80SNOkGFTx43pk6ENWNJJaTzPYRj3e')" }}></div>
                                <div className="h-8 w-8 rounded-full border-2 border-background-dark bg-gray-500 bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDUXkt3_DKzbxPWpk9cmReJKfDV-XRBHShjCV_BK8kdwEQb4ADa2ZvJyPoSzmBJY4q5ueVNtxxyg-D9AezNw8z6GM5FuXNcbHtuc_o53IT7lPKQScfohy0bM_l8Y0aUw00yWz2deLYIWn2D8wPNEHgHP_FZSaA_rihQB9qz8W-MOqlX_2VEFKFRn48THkq_vTHRCDhN1facIjydHPHUSHzBuyLZft1KIMyk9uDE-_vM8Q0Xcg2fD4uzVO6xeS3SlNC821wus4YGUKmK')" }}></div>
                                <div className="h-8 w-8 rounded-full border-2 border-background-dark bg-gray-500 bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBkCGYVJ4mt71TUUstuhS6idmyDcPwhAh2H_Grq5huYVPgYC3MaQAb_g5AZSUR3g_g5FJjb2sMcaiKY22I1Q0V4mzf7gvUEpGyBhTny9wmUxB8Cmq8Q_JCB93ippBwj5JRbJJjJAcF4V1BT9KRdABqpzRWq1AT48X1DWMdeOOLOWKBaS0zCsv6oet9Sp28gGDa904WEk21C5FIuo3Dh54dVaUJuUuoGKpVerOWf3pvtNcymOyzLOJbgP39hZ14Rk2wHAwjf71NgPCBn')" }}></div>
                                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background-dark bg-surface-dark text-xs font-medium text-white">+2k</div>
                            </div>
                            <p>Join 2,000+ new students this week</p>
                        </div>
                    </div>

                    {/* Hero Image / Mockup */}
                    <div className="lg:col-span-6 mt-16 lg:mt-0 relative">
                        <div className="relative mx-auto w-full max-w-[400px] lg:max-w-full aspect-[4/5] lg:aspect-square flex items-center justify-center">
                            {/* Background Blob */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl"></div>

                            {/* Mockup Container */}
                            <div className="relative z-10 w-full h-full rounded-2xl border border-white/10 bg-surface-dark/50 backdrop-blur-sm p-4 shadow-2xl overflow-hidden group">
                                {/* Fake UI Header */}
                                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                            <span className="material-symbols-outlined text-sm">person</span>
                                        </div>
                                        <div>
                                            <div className="h-2 w-24 bg-white/20 rounded mb-1"></div>
                                            <div className="h-2 w-16 bg-white/10 rounded"></div>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-gray-400">notifications</span>
                                </div>

                                {/* Fake Content Blocks */}
                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="h-24 rounded-lg bg-surface-darker border border-white/5 p-3 flex flex-col justify-between hover:border-primary/50 transition-colors">
                                        <span className="material-symbols-outlined text-primary">code</span>
                                        <div className="h-2 w-12 bg-white/20 rounded"></div>
                                    </div>
                                    <div className="h-24 rounded-lg bg-surface-darker border border-white/5 p-3 flex flex-col justify-between hover:border-primary/50 transition-colors">
                                        <span className="material-symbols-outlined text-blue-400">design_services</span>
                                        <div className="h-2 w-12 bg-white/20 rounded"></div>
                                    </div>
                                </div>

                                {/* Large Image Area */}
                                <div className="w-full h-48 rounded-lg bg-cover bg-center mb-4 relative" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCCkJNMjvPHdF2JSYTFEUMjH4j-hLxBVJXrrr3QiI9Bxuy71U8uRMjH1-PRnGaN4Bhin_d2fVB17XpIdJBt4rGaYfWvAlQGzL-QRwmHEkoeZe13OAeBNfrABx_uq17QykGVEoc-I48pY9PNCOT5B21aKYlGsJ2oU9_BjdN1iIRRgaJDf-FoGrIbNwE5y0X_ez9I_vb6cZRAcgH8Fye4R_GF_FD-_KO8Pryblsf-eAkO5H-k_qRHLK675CxTeR64u1646DnqOWb1d5w5')" }}>
                                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs text-white">In Progress</div>
                                </div>

                                {/* Floating Success Card */}
                                <div className="absolute top-1/2 -right-4 lg:-right-8 bg-surface-dark border border-white/10 p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
                                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-background-dark">
                                        <span className="material-symbols-outlined">check</span>
                                    </div>
                                    <div>
                                        <p className="text-white text-sm font-bold">Course Completed!</p>
                                        <p className="text-gray-400 text-xs">Python Mastery</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
