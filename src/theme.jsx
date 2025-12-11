export const getDisgn = (mode) => (
    {
        palette: {
            mode,
            ...(mode === "light" 
                ?
                
                {
                    // light mode
                }
                :
                {
                    // dark mode
                })
        }
    }
);

