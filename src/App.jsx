import { useEffect, useState } from 'react'
import './App.css'

const viewed = [];

const Pokemons = ["Rattata", "Pidgey", "Zubat", "Caterpie", "Weedle",
  "Magikarp", "Bidoof", "Sentret", "Zigzagoon", "Geodude"]

function Counter({ item }) {
  const [point, setPoint] = useState(0);

  // if (item in viewed) {
  //   setPoint(0);
  // }
  // else {
  //   viewed.push(item);
  //   setPoint(prev => prev + 1);
  // }

  return (
    <div className="status">
      <p><span>Score </span>{point}</p>
      <p><span>Best Score </span>{viewed.length}</p>
    </div>
  )
}

function randomPo(list) {
  const index = Math.floor(Math.random() * list.length);
  return list[index]
}

function Box({ imageUrl, name, setTest }) {
  return (
    <div className="box">
      <img src={imageUrl} alt="pokemon" onClick={() => setTest(prev => prev + 1)} />
      <p>{name}</p>
    </div>
  )
}

let srcs = 'https://media3.giphy.com/media/v1.Y2lkPWFkNTIyM2M4dnRicDl5eWZscDN2M3NieGM3ZGR6dmxueDFjM2FxODZkeDRjbTN0NiZlcD12MV9naWZzX3RyYW5zbGF0ZSZjdD1n/lh6EKzQdQghw784jvq/giphy.gif';
let num = 1;
export default function App() {
  const [test, setTest] = useState(0);
  const [image, setImage] = useState(srcs);
  const [name, setName] = useState('Pokemon')

  useEffect(() => {
    async function fetchGif() {
      const po = randomPo(Pokemons)
      const str = await fetch(`https://pokeapi.co/api/v2/pokemon/${po}`);
      const jsonStr = await str.json();
      setName(jsonStr.name)
      setImage(jsonStr.sprites.front_default)
    }
    fetchGif()
  }, [test])

  return (
    <div className='main-page'>
      <header> <h1>Memory Card Game</h1>
        <Counter item="image" />
        <div className="pokemon">

          <img src={image} alt="pokemon" onClick={() => setTest(prev => prev + 1)} />
        </div>
      </header>
      <main>
        <Box imageUrl={image} name={name} setTest={setTest} />
        <Box imageUrl={image} />
        <Box image="image" />
        <Box image="image" />
        <Box image="image" />
        <Box image="image" />
        <Box image="image" />
        <Box image="image" />
        <Box image="image" />
        <Box image="image" />
      </main>
      <footer>
      </footer>
    </div>
  )
}