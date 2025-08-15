import { useState, useEffect } from "react"

function useEffectExample() {

    const [count, setCount] = useState(0)


    useEffect(() => {
        // This will run after every render
        console.log(`You clicked ${count} times`)

        // Cleanup function
        return () => {
            console.log('Cleanup function called')
        }
    }, [count]); // Dependency array, effect runs only when count changes



    return (
        <>
        <h5> Count : {count}</h5>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        </>
    )
}

export default useEffectExample;