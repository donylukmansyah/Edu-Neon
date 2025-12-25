export function TrustedBy() {
    return (
        <div className="w-full border-y border-white/5 bg-background-dark/50 py-10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <p className="text-center text-sm font-medium text-gray-500 mb-6">TRUSTED BY INNOVATIVE TEAMS AT</p>
                <div className="flex flex-wrap justify-center gap-8 lg:gap-16 opacity-50 grayscale transition-all hover:grayscale-0 hover:opacity-100">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="material-symbols-outlined">diamond</span> ACME
                    </h3>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="material-symbols-outlined">change_history</span> VERTEX
                    </h3>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="material-symbols-outlined">all_inclusive</span> INFINITY
                    </h3>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="material-symbols-outlined">api</span> NEURAL
                    </h3>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="material-symbols-outlined">language</span> GLOBAL
                    </h3>
                </div>
            </div>
        </div>
    );
}
