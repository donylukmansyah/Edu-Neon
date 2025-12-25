export function Testimonials() {
    const testimonials = [
        {
            stars: 5,
            text: "\"This platform completely changed how I approach coding. The AI tutor feature is a game-changer for late-night debugging sessions.\"",
            name: "Sarah Jenkins",
            title: "Frontend Developer",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwIAIoxgW4H6kEjahA9draafU5RUL415DfqrJt-NdSu1Gq8nuB7UgcKaTR3LWwcKveGZcMgdafvGCDJiE_lfFLfLNem8nNCQAiHCEWt1WtH2yEnBja10xjM8S6dC-t7S4uNnJ_SrMN_b2RAgmRNNr5M2EmpZGRoq-pCoKN5FyWv42CEiLSd1s0nN35M1OtLdunnYtnloIEXewiRemkMtKgc4WafkHp9WIhqmBNlyW6iJQZyaBT1vdgQdAFvl_05vXfD-XRfXR0BUG_"
        },
        {
            stars: 5,
            text: "\"The quality of the courses is unmatched. I landed my first job as a Product Designer just 3 months after finishing the UX specialization.\"",
            name: "Marcus Chen",
            title: "Product Designer",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdcs_889HKtj83uKiee_kIG4pf1qJhBG9WqsJoBjA8SbtkeoPI2FQYqP1En-mnoh4vabD7D6MdJFgnuHOm4e2vZwAHmaE4ZCKIFLmsb2X0YmXqrEI3Yl-F-cep7kUNcUlU6jC2Xv6bf1AeGozjb1asjhmJ_CtNguEZSuTcXrhi9w8t2et8xNFOAnthHDV6_orK3oiqdC3rITYcCWW9joZWusomaSF_AkY_qPXQCHOG81tC0JoMz_M8jyG6D8JK98hz3aj4R17fNnh0",
            featured: true
        },
        {
            stars: 5,
            text: "\"I love the offline mode. I travel a lot and being able to download lessons and watch them on the plane is fantastic.\"",
            name: "Elena Rodriguez",
            title: "Digital Nomad",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQgPpxsFMrrFAbuwJJVVBazO4Cuxr8xtt-KGbF-uSs5ZQDwZYVKetpdZOLJhDgstFodj4LETK4TSp1vqXwZyFYpNXVG6YZ9fi4_lDX6hdTRADZV3Wt6d_wP9xmmJl6FCQyOF8rv7H1XtYm-K9UTzCHkTBFCXaw71-Yl9XEZA_HSA2ZNMn91s4mZ9E3zvXcNYiZvA90iE8-UdR_EYBE8WJAVgMz8IKhHgcLcyHL7HucX0nkAe8GZCdz1-NDU2Vv7XjZepxwGM-tUcfW"
        }
    ];

    return (
        <section className="py-24 bg-surface-darker">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Don't Trust Us, Hear From Our Students Instead</h2>
                        <p className="mt-4 text-gray-400">Join thousands of satisfied learners who have transformed their careers.</p>
                    </div>
                    <button className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">
                        View All Testimonials <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className={`rounded-2xl bg-surface-dark p-8 border border-white/5 relative ${testimonial.featured ? 'shadow-lg shadow-primary/5 border-t-2 border-t-primary' : ''}`}
                        >
                            <div className="flex gap-1 text-yellow-400 mb-4">
                                {[...Array(testimonial.stars)].map((_, i) => (
                                    <span key={i} className="material-symbols-outlined text-sm fill-current">star</span>
                                ))}
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed mb-6">{testimonial.text}</p>
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-cover" style={{ backgroundImage: `url('${testimonial.avatar}')` }}></div>
                                <div>
                                    <p className="text-white font-bold text-sm">{testimonial.name}</p>
                                    <p className="text-gray-500 text-xs">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
