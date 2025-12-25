import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-background-dark pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Column 1: Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="flex size-8 items-center justify-center rounded bg-primary/10 text-primary">
                                <span className="material-symbols-outlined text-lg">school</span>
                            </div>
                            <h2 className="text-lg font-bold text-white">
                                Edu<span className="text-primary">Neon</span>
                            </h2>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed mb-6">
                            Empowering the next generation of creators and thinkers with accessible, high-quality education powered by technology.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">public</span></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">alternate_email</span></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">rss_feed</span></a>
                        </div>
                    </div>

                    {/* Column 2: Links */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Platform</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Browse Courses</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Mentorship</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Pricing</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">For Business</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Links */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Company</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Careers</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Blog</a></li>
                            <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Stay Updated</h3>
                        <p className="text-sm text-gray-400 mb-4">Subscribe to our newsletter for the latest updates and free resources.</p>
                        <div className="flex gap-2">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-surface-dark border-white/10 text-white placeholder:text-gray-500 focus-visible:ring-primary/50"
                            />
                            <Button size="icon" className="bg-primary text-background-dark hover:bg-green-400 shrink-0">
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-500">© 2023 EduNeon Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-xs text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="text-xs text-gray-500 hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="text-xs text-gray-500 hover:text-white transition-colors">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
