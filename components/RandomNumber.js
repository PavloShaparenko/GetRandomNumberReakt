import { useState } from 'react'
import getRandomNumber from '../utils/GetRandomNumber'


function RandomNumber(props) {
  const max = props.maxNum 
  const [number, setNumber] = useState(() => getRandomNumber(max));

  return(
    <div>
      <h2>{number}</h2>
      <button onClick={() => setNumber(getRandomNumber(max))}>Generate Random Number</button>
      <p>Your random number is: </p>
    </div>
  )
}

export default RandomNumber