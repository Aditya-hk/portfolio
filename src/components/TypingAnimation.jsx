import React, { useState, useEffect } from 'react';

export const TypingAnimation = ({ texts, speed = 150, pause = 1500 }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const handleTyping = () => {
            const currentFullText = texts[currentTextIndex];

            if (isDeleting) {
                setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
            } else {
                setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
            }

            if (!isDeleting && displayedText === currentFullText) {
                setTimeout(() => setIsDeleting(true), pause);
            } else if (isDeleting && displayedText === '') {
                setIsDeleting(false);
                setCurrentTextIndex((prev) => (prev + 1) % texts.length);
            }
        };

        const timer = setTimeout(handleTyping, isDeleting ? speed / 2 : speed);
        return () => clearTimeout(timer);
    }, [displayedText, isDeleting, texts, currentTextIndex, speed, pause]);

    return (
        <span className="typing-text">
            {displayedText}
            <span className="cursor">|</span>
        </span>
    );
};
