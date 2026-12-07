
export default function AboutCode() {
    return (
        <div className="
            overflow-hidden rounded-xl
            bg-navy text-cream
            shadow-lg shadow-navy/15
        ">
            {/* Editor toolbar */}
            <div className="
                flex items-center gap-2
                border-b border-white/10
                bg-soft-navy px-4 py-3
            ">
                <span className="
                    h-2.5 w-2.5 rounded-full bg-terracotta
                "/>

                <span className="
                    h-2.5 w-2.5 rounded-full bg-peach
                "/>

                <span className="
                    h-2.5 w-2.5 rounded-full bg-cream
                "/>

                <span className="
                    ml-2 font-mono text-xs text-cream
                ">
                    aboutMe.ts
                </span>
            </div>

            {/* Code content */}
            <div className="
                p-5 font-mono text-xs
                leading-loose sm:text-sm
            ">
                <p>
                    <span className="text-peach">const</span>
                    {' me = {'}
                </p>

                <p className="pl-4">
                    curious:
                    <span className="text-peach">
                        {' true'}
                    </span>,
                </p>

                <p className="pl-4">
                    interests: [
                </p>

                <p className="pl-8 text-peach">
                    'technology',
                </p>

                <p className="pl-8 text-peach">
                    'finance',
                </p>

                <p className="pl-8 text-peach">
                    'travel'
                </p>

                <p className="pl-4">],</p>

                <p className="pl-4">
                    stillLearning:
                    <span className="text-peach">
                        {' true'}
                    </span>
                </p>

                <p>{'};'}</p>

                <p className="mt-4 text-cream/70">
                    // A work in progress...
                </p>
            </div>
        </div>
    )
}
