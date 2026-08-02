import { useRef, useEffect } from "react";

export default function HourlyScroll({ hourly, onDarkMode }) {
  const scrolling = useRef(null);

  useEffect(() => {
    const scrollingElement = scrolling.current;

    function handleScroll() {
      if (!scrollingElement) return;

      const scrollLeft = scrollingElement.scrollLeft;
      const maxScroll = scrollingElement.scrollWidth - scrollingElement.clientWidth;

      if (scrollLeft > maxScroll * 0.3) {
        onDarkMode(true);
      } else {
        onDarkMode(false);
      }
    }

    scrollingElement.addEventListener("scroll", handleScroll);
    return () => scrollingElement.removeEventListener("scroll", handleScroll);
  }, [onDarkMode]);

  return (
    <div className="hourly-scroll" ref={scrolling}>
      {hourly.map((h, index) => (
        <div key={index} className="hour-card">
          <p className="hour-time">{h.time}</p>
          <p className="hour-temp">{Math.round(h.temp)}°</p>
          <p className="hour-desc">{h.desc}</p>
        </div>
      ))}
    </div>
  );
}