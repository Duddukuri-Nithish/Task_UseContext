import React, { useContext } from 'react'
import { MyContext } from '../context/context';

function Home() {
    let data = useContext(MyContext);
    return (
        <div>
            <h1>Home</h1>
            <p>{data}</p>
        </div>
    )
}

export default Home