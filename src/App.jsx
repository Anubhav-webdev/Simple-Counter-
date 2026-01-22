import { useState } from 'react'
function App() {
  let [number, setNumber] = useState(5)

  const add = () => {
    if (number < 20) {
      setNumber(number + 1)
    }
  }

  const remove = () => {
    if (number > 0) {
      setNumber(number - 1)
    }

  }

  return (
    <>
      <h1>Counter Project</h1>
      <h2>Count: {number}</h2>
      <button onClick={add}>ADD VALUE</button>
      <br />
      <br />
      <button onClick={remove}>REMOVE VALUE</button>
      <p>Counter Number: {number}</p>
    </>
  )
}

export default App