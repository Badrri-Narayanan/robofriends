import { ReactNode } from 'react';

const Scroll = ({ children }: { children: ReactNode }) => (
    <div className="scroll-container" role="region" aria-label="Robot cards" tabIndex={0}>
        {children}
    </div>
);

export default Scroll;