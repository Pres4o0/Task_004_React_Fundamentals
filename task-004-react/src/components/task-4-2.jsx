import { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)} disabled={count === 0}>-</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </>
    )
}

export default Counter;