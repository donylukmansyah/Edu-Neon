import { useState } from 'react';
import { Button } from "@/components/ui/button";

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>school</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-white">
                        Edu<span className="text-primary">Neon</span>
                    </h1>
                </div>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-8">
                    {['Home', 'Features', 'Courses', 'Testimonials', 'Pricing', 'Resources'].map((item) => (
                        <a
                            key={item}
                            href="#"
                            className="text-sm font-medium text-gray-300 hover:text-primary transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                <div className="hidden lg:flex items-center gap-4">
                    <Button
                        variant="outline"
                        className="border-white/20 text-white hover:bg-white/5 hover:border-white/40 hover:text-white bg-transparent"
                    >
                        Contact Us
                    </Button>
                    <Button
                        className="bg-primary text-background-dark font-bold shadow-lg shadow-primary/20 hover:bg-[#0be050] hover:scale-105 hover:shadow-primary/40 transition-all"
                    >
                        Get Started
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2 text-gray-300"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <span className="material-symbols-outlined">menu</span>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t border-white/5 bg-background-dark px-6 py-4 space-y-4">
                    <div className="flex flex-col gap-4">
                        {['Home', 'Features', 'Courses', 'Testimonials', 'Pricing', 'Resources'].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-base font-medium text-gray-300 hover:text-primary transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                        <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
                            <Button
                                variant="outline"
                                className="w-full border-white/20 text-white hover:bg-white/5 bg-transparent"
                            >
                                Contact Us
                            </Button>
                            <Button
                                className="w-full bg-primary text-background-dark font-bold hover:bg-[#0be050]"
                            >
                                Get Started
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
