import { useEffect, useState, useRef } from 'react'
import './App.css'

// an array containing the ten pokemon to be rendered randomly
const Pokemons = ["Rattata", "Pidgey", "Zubat", "Caterpie", "Weedle",
  "Magikarp", "Bidoof", "Sentret", "Zigzagoon", "Geodude"]
// a component to show the score board
function Counter({ point, bestScore = 0}) {

  return (
    <div className="status">
      <p><span>Score </span>{point}</p>
      <p><span>Best Score </span>{bestScore}</p>
    </div>
  )
}
// a function that accepts an array and returns an item from it randomly
function randomPo(list) {
  const index = Math.floor(Math.random() * list.length);
  return list[index]
}
// a component for the image cards
function Box({ array, setArray }) {
  const [test, setTest] = useState(0);
  const [image, setImage] = useState("#");
  const [name, setName] = useState('Pokemon')
  // thsi handles the click to update the scoreboard
  const handleClick = (item) => {

    if (array?.includes(item)) {
      setArray([]);
      return;
    }
    // spread operator is used to keep the original array safe, non-mutating method
    setArray?.(prevItems => [...prevItems, item])
  }
  // this fetch an image of one of the ten pokemon from the pokeomos array list
  useEffect(() => {
    async function fetchGif() {
      const po = randomPo(Pokemons)
      const str = await fetch(`https://pokeapi.co/api/v2/pokemon/${po}`);
      const jsonStr = await str.json();
      setName(jsonStr.name)
      setImage(jsonStr.sprites.front_default)
      // makes sure the render isn't first or because of render, to not fill the array before the game
      if(test !== 0){
        handleClick(jsonStr.name)
      }
      
    }
    fetchGif()
  }, [test])

  // to render the imageCard after a click, to fetch a new image
  const interact = () => {
    setTest(prev => prev + 1)
  }

  return (
    <div className="box" onClick={interact}>
      <img src={image} alt="pokemon" />
      <p onClick={handleClick}>{name}</p>
    </div>
  )
}


export default function App() {
  const [viewed, setViewed] = useState([])

  // useRef to keep track the best score in the score board
  const currentViewed = useRef(viewed);
  const prevViewed = useRef([]);
  if(viewed !== currentViewed.current){
    if(prevViewed.current.length < currentViewed.current.length){
      prevViewed.current = currentViewed.current;
    }
    currentViewed.current = viewed;
  }

  return (
    <div className='main-page'>
      <header> <h1>Memory Card Game</h1>
        <Counter point={viewed.length} bestScore={Math.max(viewed.length,prevViewed.current.length)}/>

      </header>
      <main>
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        <Box setArray={setViewed} array={viewed} />
        

      </main>
      <footer>
      </footer>
    </div>
  )
}