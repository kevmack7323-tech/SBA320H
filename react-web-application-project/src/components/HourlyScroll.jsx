import { useRef, useEffect } from "react";

export default function HourlyScroll({ hourly, sunset, onDarkmode }) {
    const scrollRef = useRef(null);

    useEffect(() => {
        const scrolling = scrollRef.current;

        function handleScroll() {
            if (!scrolling) return;

            const scrollLeft = scrolling.scrollLeft;
            const maxScroll = scrolling.scrollWidth - scrolling.clientWidth;

            const threshold = maxScroll * 0.7;

            if (scrollLeft >= threshold) {
                onDarkmode(true);
            } else {
                onDarkmode(false);
            }
        }

        scrolling.addEventListener("scroll", handleScroll);
        return () => scrolling.removeEventListener("scroll", handleScroll);
    }, [sunset, onDarkmode]);

    return (
        <div className="hourly-scroll" ref={scrollRef}>
            {hourly.map((h, index) => (
                <div key={index} className="hour-card">
                    <p>{h.time}</p>
                    <p>{Math.round(h.temp)}°</p>
                    <p>{h.desc}</p>
                </div>
            ))}
        </div>
    );
}