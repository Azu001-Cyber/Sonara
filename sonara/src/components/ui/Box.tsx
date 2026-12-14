

const  Box = ({children, className}) => {
    return(
        <>
            <div className={`bg-surface border border-muted rounded-md p-5 shadow-text shadow-xs ${className}`}>
                {children}
            </div>
        </>
    )
}

export default Box;