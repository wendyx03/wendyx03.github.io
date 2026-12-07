
import { useEffect, useState } from 'react'
import { Clock3 } from 'lucide-react'

const cities = [
    {
        name: 'Sydney',
        timezone: 'Australia/Sydney',
    },
    {
        name: 'Shanghai',
        timezone: 'Asia/Shanghai',
    },
    {
        name: 'London',
        timezone: 'Europe/London',
    },
]

function getTime(date: Date, timezone: string) {
    return new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    }).format(date)
}

function getDate(date: Date, timezone: string) {
    return new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        weekday: 'short',
        day: 'numeric',
        month: 'short',
    }).format(date)
}

export default function WorldClocks() {
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        const timer = window.setInterval(() => {
            setNow(new Date())
        }, 1000)

        return () => window.clearInterval(timer)
    }, [])

    return (
        <div className="
            relative border border-sand
            bg-cream p-6 text-navy
            shadow-md shadow-navy/10
        ">
            <span className="washi-tape" />

            <div className="
                mb-5 flex items-center justify-between
            ">
                <h2 className="
                    font-handwritten text-4xl
                    font-semibold
                ">
                    My world clocks
                </h2>

                <Clock3
                    size={24}
                    strokeWidth={1.5}
                    className="text-terracotta"
                />
            </div>

            <div className="divide-y divide-sand">
                {cities.map(city => (
                    <div
                        key={city.name}
                        className="
                            flex flex-wrap items-center
                            justify-between gap-2 py-3
                        "
                    >
                        <div>
                            <p className="
                                font-handwritten text-2xl
                                font-semibold
                            ">
                                {city.name}
                            </p>

                            <p className="
                                font-sans text-xs
                                text-navy/70
                            ">
                                {getDate(now, city.timezone)}
                            </p>
                        </div>

                        <p className="
                            font-mono text-lg
                            font-medium tabular-nums
                            text-navy
                        ">
                            {getTime(now, city.timezone)}
                        </p>
                    </div>
                ))}
            </div>

            <p className="
                mt-4 text-center
                font-handwritten text-lg
                text-terracotta
            ">
                Somewhere in the world...
            </p>
        </div>
    )
}