export default function Loading() {
    return (
        <div className="space-y-12 animate-pulse">
            <div className="h-16 bg-white/5 rounded-2xl w-full max-w-2xl mx-auto" />

            <div className="h-[600px] bg-white/5 rounded-[2.5rem] w-full" />

            <section className="space-y-8">
                <div className="h-10 bg-white/5 rounded-full w-48" />
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-32 bg-white/5 rounded-2xl" />
                    ))}
                </div>
            </section>
        </div>
    );
}
