import React from 'react';

const Navbar = () => {
    const [isVisible, setIsVisible] = React.useState(true);

    React.useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 px-6 pt-2 pb-6 pointer-events-none transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="w-full flex justify-between items-start">
                <img
                    src="/maktoob-logo-text.png"
                    alt="Maktoob Logo"
                    className="-mt-2 h-24 md:h-[7.5rem] w-auto object-contain pointer-events-auto"
                />
                <button className="mt-4 pointer-events-auto bg-white text-ink text-sm md:text-base px-6 py-3 rounded-full border-2 border-ink shadow-[3px_3px_0px_0px_#2a2b28] hover:translate-y-0.5 hover:shadow-none transition-all duration-200 font-bold uppercase tracking-wide">
                    JOIN WAITLIST
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
