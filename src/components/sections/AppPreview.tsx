import { Button } from "@/components/ui/button";

export function AppPreview() {
    return (
        <section className="py-24 overflow-hidden relative">
            <div className="absolute top-1/2 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px] -translate-y-1/2"></div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
                    {/* Left: App Visuals (Stacked Cards) */}
                    <div className="relative h-[500px] w-full hidden lg:block">
                        {/* Card 1 (Back) */}
                        <div className="absolute top-0 left-8 w-[80%] h-[400px] bg-surface-dark border border-white/5 rounded-2xl transform rotate-[-6deg] opacity-60 scale-95"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAx8d1G8VTq5t1KVKNU_vSCd_CWWF9WZbe_t0ugXABRtkBqX6zB3X6NnOfmsCdGOEi1ab4It2v-1sBgAKit-KKk2qYsd7RwciVBZiUObvhRh6QxPLvV4CVP2hU1YiO9yK6EuJfMwBC63q0NmRxZW_-TXHlIVVQICwgspEPEmO7bfSL9wP0NgVUGA3x34yCe8LH-MlKiCAphEbYVILzz9JqFAI2PZeM24jrPfHcjpyZQABIz6aHcpEB6XyQh1-1GwW_jduGJx2vEy3Ap')", backgroundSize: 'cover' }}></div>

                        {/* Card 2 (Middle) */}
                        <div className="absolute top-4 left-4 w-[80%] h-[400px] bg-surface-dark border border-white/5 rounded-2xl transform rotate-[-3deg] opacity-80 scale-98 shadow-2xl"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUg2oF2b3XA9avH8r7o50a9PuyjO6I2fWw-N2wlxzS-ShA68PjEGueO5uyGAiuMh_ggnY4Lmk4I81ji9qeID-P_NI9hZusn3ShVIiCw1DGlQE1tSL5wWvgWzhaIogVFYlwBMc7relbUlP99OqkVb4SPbjlMmVLDz-c5CKcXALhMxSPduT7YFbHFFrbPJvf0UsNob4RI0MG7i7uwvMQKo273NiYgezUAuc83C0e3okMH-RYdwt7rW9SLH8AaCViYaEhXDH42ENEZ4QQ')", backgroundSize: 'cover' }}></div>

                        {/* Card 3 (Front) */}
                        <div className="absolute top-8 left-0 w-[80%] h-[400px] bg-surface-dark border border-white/10 rounded-2xl transform rotate-0 shadow-2xl shadow-black/50 overflow-hidden flex flex-col">
                            <div className="h-40 bg-cover bg-center relative" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8XLRedXMGvkNmzg1rtmjagSFgomoLvrfyJGe1BT5Wt7Ibodqane-E7_98rArHbZeyXOdZcVkpRiAxWij3rIl-HiCYut9sm_v1F6QwGF_XZNI6BNjLPlQsTeGLnRmWhE0pjk_i22mQud2_GQpe_21l3d_vKMe80P8v_9NIxw8CFuJIraBZo922RQPegq3Jq-1fMqWnNgioYWJedNvi13DmmRl4bzDN9NlcVA19QBtJ8XSqh6hQxJQ3YQahpA7TxxJfCC_IAk_lDWv9')" }}>
                                <div className="w-full h-full flex items-center justify-center bg-black/40">
                                    <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                                        <span className="material-symbols-outlined text-white">play_arrow</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 flex-1 bg-surface-darker">
                                <div className="h-4 w-32 bg-primary/20 rounded mb-4"></div>
                                <div className="h-2 w-full bg-white/10 rounded mb-2"></div>
                                <div className="h-2 w-2/3 bg-white/10 rounded mb-6"></div>
                                <Button className="w-full bg-primary text-background-dark font-bold hover:bg-[#0be050]">Resume Learning</Button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Only Visual */}
                    <div className="lg:hidden w-full h-64 bg-surface-dark rounded-xl mb-10 border border-white/10 flex items-center justify-center text-gray-500">
                        <div className="text-center">
                            <span className="material-symbols-outlined text-4xl mb-2">phone_iphone</span>
                            <p className="text-sm">Interactive Mobile Experience</p>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="flex flex-col gap-8">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">Immersive Learning Experience</h2>
                            <p className="text-lg text-gray-400">Our mobile-first approach ensures you can learn effectively, no matter where you are. We've optimized every interaction for touch.</p>
                        </div>
                        <ul className="space-y-6">
                            {[
                                { icon: "quiz", title: "Interactive Quizzes", desc: "Test your knowledge with gamified assessments that adapt to your level." },
                                { icon: "sync", title: "Seamless Sync", desc: "Pick up exactly where you left off on any device, browser, or app." },
                                { icon: "verified", title: "Expert Content", desc: "Curated materials from industry leaders at Google, Meta, and more." }
                            ].map((item, idx) => (
                                <li key={idx} className="flex gap-4">
                                    <div className="flex-none h-10 w-10 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">{item.icon}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg">{item.title}</h3>
                                        <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-8">
                            {[
                                { val: "90+", label: "Courses" },
                                { val: "10K+", label: "Students" },
                                { val: "4.9", label: "Rating" }
                            ].map((stat, idx) => (
                                <div key={idx}>
                                    <p className="text-3xl font-bold text-white">{stat.val}</p>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
