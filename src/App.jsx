import { useEffect, useState } from 'react'
import './App.css'

let srcs = 'https://media3.giphy.com/media/v1.Y2lkPWFkNTIyM2M4dnRicDl5eWZscDN2M3NieGM3ZGR6dmxueDFjM2FxODZkeDRjbTN0NiZlcD12MV9naWZzX3RyYW5zbGF0ZSZjdD1n/lh6EKzQdQghw784jvq/giphy.gif';
let num = 1;
export default function App() {
  const [test, setTest] = useState(0);
  const [image, setImage] = useState(srcs);
  useEffect(() => {
    fetch('https://api.giphy.com/v1/gifs/translate?api_key=RU7izaFu1PgMqsGEishclpcFDQo7Otli&s=dogs')
      .then(function (response) {
        return response.json();
      })
      .then(function (response) {
        setImage(response.data.images.original.url)
        // srcs = response.data.images.original.url;
        num++
        console.log(srcs)
      })

  }, [test])


  return (
    <div className='main-page'>
      <header> <h1>Memory Card Game</h1></header>
      <main>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
        <div className="box"></div>
      </main>
    <footer>
    </footer>
    </div>
  )
}

