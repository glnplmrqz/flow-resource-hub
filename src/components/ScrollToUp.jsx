import {useEffect, useState}  from 'react';
import {ArrowUp} from 'lucide-react';
import './ScrollToUp.css'

export default function ScrollToUp(){
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            const scrollTop = 
            window.scrollY || document.documentElement.scrollTop || document.body.scrollTop;

            setVisible(scrollTop > 20);
        }

        toggleVisibility();
        window.addEventListener('scroll', toggleVisibility, {passive: true});
        return () => window.removeEventListener('scroll', toggleVisibility);

    }, []);

    // Handle Click
    const handleClick = () => {
        window.scrollTo({top: 0, behavior: 'smooth'});
        document.documentElement.scrollTo({top: 0, behavior: 'smooth'});
        document.body.scrollTo({top: 0, behavior: 'smooth'});
    };

    if(!visible) return null;

    return(
        <button
            type='button'
            onClick={handleClick}
            className="fh-scroll-top btn btn-primary rounded-circle position-fixed bottom-0 end-0 translate-middle-y m-3 d-flex align-items-center justify-content-center d-md-none shadow"
            aria-label="Back to top"
        >
            <ArrowUp size={20} aria-hidden="true"/>
        </button>
    )
}