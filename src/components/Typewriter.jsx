import { useEffect, useRef, useState } from "react";

function Typewriter({ text, as = "p", className = "" }) {
    const [displayedText, setDisplayedText] = useState("");
    const [isVisible, setIsVisible] = useState(false);

    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.3
            }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) {
            return;
        }

        setDisplayedText("");

        let index = 0;

        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, index + 1));

            index++;

            if (index >= text.length) {
                clearInterval(interval);
            }
        }, 50);

        return () => clearInterval(interval);

    }, [isVisible, text]);

    const Element = as;

    return (
        <Element
            ref={elementRef}
            className={className}
        >
            {displayedText}
        </Element>
    );
}

export default Typewriter;