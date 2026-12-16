import React from 'react';

interface BoxProps{
    children: React.ReactNode;
    className?:string;
}

const  Box = ({children, className}:BoxProps) => {
    return(
        <>
            <div className={`bg-surface border border-muted rounded-md p-5 shadow-text shadow-xs ${className}`}>
                {children}
            </div>
        </>
    )
}

export default Box;