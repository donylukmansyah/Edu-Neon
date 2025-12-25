import { Button } from "@/components/ui/button";

export function CTA() {
    return (
        <section className="py-20 px-6">
            <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-b from-surface-dark to-surface-darker border border-white/5 p-8 md:p-16 text-center relative overflow-hidden">
                {/* Decorative Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[200px] w-[600px] bg-primary/10 blur-[80px]"></div>

                <h2 className="relative text-3xl font-bold text-white sm:text-5xl mb-6">Start Your Learning Journey with EduNeon</h2>
                <p className="relative text-lg text-gray-400 mb-10 max-w-2xl mx-auto">Join the fastest-growing community of learners and get unlimited access to all courses, projects, and certificates.</p>

                <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button className="w-full sm:w-auto h-14 px-8 text-lg font-bold bg-primary text-background-dark shadow-lg shadow-primary/30 hover:scale-105 transition-transform">
                        Get Started For Free
                    </Button>

                    <div className="flex gap-4">
                        <button className="h-14 px-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined text-2xl">android</span>
                            <div className="text-left">
                                <p className="text-[10px] text-gray-400 leading-none">GET IT ON</p>
                                <p className="text-sm font-bold text-white leading-none mt-1">Google Play</p>
                            </div>
                        </button>
                        <button className="h-14 px-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined text-2xl">ad_units</span>
                            <div className="text-left">
                                <p className="text-[10px] text-gray-400 leading-none">Download on the</p>
                                <p className="text-sm font-bold text-white leading-none mt-1">App Store</p>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
