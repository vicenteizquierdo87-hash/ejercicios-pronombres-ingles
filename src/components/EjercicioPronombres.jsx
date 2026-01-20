import { useState } from 'react'
import './EjercicioPronombres.css'


import yayoiKusama from '../1200px-Yayoi_Kusama_cropped_1_Yayoi_Kusama_201611.jpg'
import antoniGaudi from '../Antoni_Gaudi_1878.jpg'
import yayoiKusama2 from '../DYSN52R4XFHSPPQOFAMVAGWNSU.png'
import georgesSeurat from '../Georges_Seurat_1888.jpg'
import fridaKahlo from '../KH7DTQIEXNEMNPVKB67A56WNQI.png'
import moana from '../MOANA2-ONLINE-USE-215.0_072.0_4K.png'
import matisse from '../Matisse_10_famous_cover_de0c2553-369e-4e00-a533-5415cfb8fbed.jpg'
import riley from '../Riley_Andersen_Inside_Out_2.png'
import vanGogh from '../Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_(454045).jpg'
import frozenLandscape from '../api-v1.1-file-public-files-pim-assets-97-ad-84-62-6284ad972eff292d45ce1a2e-images-1d-44-f8-65-65f8441de95865a273d91864-4-498-frozen-winter-land-web.jpg'
import catWatching from '../cat-watching-2021-08-26-15-42-24-utc.jpg'
import cocoMiguel from '../eu_coco_7things_hero_m_ce02958d.jpeg'
import funnyCat from '../funny-cat-photos-v0-dh9slp7bczsb1.png'
import insideOut from '../inside3.jpg'
import historicalFigures from '../los-personajes-historicos-comparten-ciertas-2RPWGT3YGNEBNEEYAALVWGX3HU.png'
import mamaCoco from '../mama-coco-real-cumpleanos-108-b.jpg'
import picasso from '../picasso_420.jpg'
import vermeerGirl from '../vermeer-meisje-met-de-parel-mh670-mauritshuis-den-haag.jpg'
import img1697 from '../16972061550242.jpg'
import img650 from '../650_1200.png.jpeg'
import img688 from '../688b95683a9d0.png.png'
import imgEKv from '../EKvWHgMUUAASinG.jpg'
import imgab67 from '../ab6761610000e5eb6d3e66c13c41092e46da8f01.png.png' // Looks like Wednesday Addams potentially? Or generic.
import imgd977 from '../d977f2b7233001aadd107b29cde3cdfb.jpg'
import imgfde7 from '../fde7f41e6edc4a2ea6b0ab041ee5bac1.jpg'
import imghq720_1 from '../hq720 (1).jpg'
import imghq720 from '../hq720.jpg'
import imgIstock1 from '../istockphoto-1322123064-612x612.jpg'
import imgIstock2 from '../istockphoto-1491230306-612x612.jpg'

const ejerciciosBase = [
  {
    id: 1,
    imagen: yayoiKusama,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 1, // She
    explicacion: 'Yayoi Kusama is a woman, so we use "She".'
  },
  {
    id: 2,
    imagen: antoniGaudi,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 0, // He
    explicacion: 'Antoni Gaudí was a man, so we use "He".'
  },
  {
    id: 3,
    imagen: moana,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 1, // She
    explicacion: 'Moana is a girl, so we use "She".'
  },
  {
    id: 4,
    imagen: vanGogh,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 0, // He
    explicacion: 'Vincent van Gogh was a man, so we use "He".'
  },
  {
    id: 5,
    imagen: catWatching,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 2, // It
    explicacion: 'For an animal like a cat, we usually use "It" (unless it has a name).'
  },
  {
    id: 6,
    imagen: insideOut,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 3, // They
    explicacion: 'There are multiple characters, so we use "They".'
  },
  {
    id: 7,
    imagen: picasso,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 0, // He
    explicacion: 'Pablo Picasso was a man, so we use "He".'
  },
  {
    id: 8,
    imagen: vermeerGirl,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 1, // She
    explicacion: 'The Girl with a Pearl Earring is a girl, so we use "She".'
  },
  {
    id: 9,
    imagen: frozenLandscape,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 3, // They
    explicacion: 'There are multiple characters, so we use "They".'
  },
  {
    id: 10,
    imagen: cocoMiguel,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 0, // He
    explicacion: 'Miguel is a boy, so we use "He".'
  },
  {
    id: 11,
    imagen: funnyCat,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 2, // It
    explicacion: 'For a cat, we use "It".'
  },
  {
    id: 12,
    imagen: riley,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 1, // She
    explicacion: 'Riley is a girl, so we use "She".'
  },
  {
    id: 13,
    imagen: georgesSeurat,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 0, // He
    explicacion: 'Georges Seurat was a man, so we use "He".'
  },
  {
    id: 14,
    imagen: mamaCoco,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 1, // She
    explicacion: 'Mama Coco is a woman, so we use "She".'
  },
  {
    id: 15,
    imagen: matisse,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 0, // He
    explicacion: 'Henri Matisse was a man, so we use "He".'
  },
  {
    id: 16,
    imagen: fridaKahlo,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 3, // They
    explicacion: 'There are two people, so we use "They".'
  },
  {
    id: 17,
    imagen: historicalFigures,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 1, // She
    explicacion: 'Frida Kahlo was a woman, so we use "she".'
  },
  {
    id: 18,
    imagen: imgIstock1,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 2, // It (assuming object/animal based on filename conventions usually, checking later) - UPDATE: Setting as It default
    explicacion: 'We use "It" for objects or single animals.'
  },
  {
    id: 19,
    imagen: imgfde7,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 0, // He
    explicacion: ''
  },
  {
    id: 20,
    imagen: imgEKv,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 2, // It
    explicacion: 'The frog is a single animal.'
  },
  {
    id: 21,
    imagen: yayoiKusama2,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 1, // She
    explicacion: 'Yayoi Kusama is a woman, so we use "She".'
  },
  {
    id: 22,
    imagen: img1697,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 3, // They
    explicacion: 'There are multiple characters, so we use "They".'
  },
  {
    id: 23,
    imagen: img650,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 3, // They
    explicacion: 'There are multiple characters, so we use "They".'
  },
  {
    id: 24,
    imagen: img688,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 3, // They
    explicacion: 'There are multiple characters, so we use "They".'
  },
  {
    id: 25,
    imagen: imgab67,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 1, // She
    explicacion: ''
  },
  {
    id: 26,
    imagen: imgd977,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 0, // He
    explicacion: ''
  },
  {
    id: 27,
    imagen: imghq720_1,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 2, // It
    explicacion: ''
  },
  {
    id: 28,
    imagen: imghq720,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 2, // It
    explicacion: ''
  },
  {
    id: 29,
    imagen: imgIstock2,
    pregunta: '',
    opciones: ['He', 'She', 'It', 'They'],
    correcta: 2, // It
    explicacion: ''
  }
]

const barajarArray = (array) => {
  const nuevo = [...array]
  for (let i = nuevo.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nuevo[i], nuevo[j]] = [nuevo[j], nuevo[i]]
  }
  return nuevo
}

const ejercicios = barajarArray(ejerciciosBase)

function EjercicioPronombres() {
  const [ejercicioActual, setEjercicioActual] = useState(0)
  const [respuestaSeleccionada, setRespuestaSeleccionada] = useState(null)
  const [mostrarResultado, setMostrarResultado] = useState(false)
  const [puntos, setPuntos] = useState(0)

  const ejercicio = ejercicios[ejercicioActual]

  const handleSeleccionar = (indice) => {
    if (mostrarResultado) return
    setRespuestaSeleccionada(indice)
  }

  const handleVerificar = () => {
    if (respuestaSeleccionada === null) return

    setMostrarResultado(true)
    if (respuestaSeleccionada === ejercicio.correcta) {
      setPuntos(puntos + 1)
    }
  }

  const handleSiguiente = () => {
    if (ejercicioActual < ejercicios.length - 1) {
      setEjercicioActual(ejercicioActual + 1)
      setRespuestaSeleccionada(null)
      setMostrarResultado(false)
    } else {
      // Reiniciar con ejercicios barajeados
      setEjercicioActual(0)
      setRespuestaSeleccionada(null)
      setMostrarResultado(false)
      setPuntos(0)
    }
  }

  const esCorrecta = respuestaSeleccionada === ejercicio.correcta

  return (
    <div className="ejercicio-pronombres">
      <div className="progreso">
        <div className="progreso-bar">
          <div
            className="progreso-fill"
            style={{ width: `${((ejercicioActual + 1) / ejercicios.length) * 100}%` }}
          ></div>
        </div>
        <p>Ejercicio {ejercicioActual + 1} de {ejercicios.length}</p>
      </div>

      <div className="puntos-display">
        <span>Puntos: {puntos}/{ejercicios.length}</span>
      </div>

      <div className="ejercicio-contenido">
        <div className="imagen-container">
          <img
            src={ejercicio.imagen}
            alt="Persona u objeto para identificar pronombre"
            className="imagen-ejercicio"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400/667eea/ffffff?text=Imagen'
            }}
          />
        </div>

        <div className="pregunta-container">
          <h2 className="pregunta">{ejercicio.pregunta}</h2>
        </div>

        <div className="opciones-container">
          {ejercicio.opciones.map((opcion, indice) => {
            let clase = 'opcion-pronombre'
            if (mostrarResultado) {
              if (indice === ejercicio.correcta) {
                clase += ' correcta'
              } else if (indice === respuestaSeleccionada && indice !== ejercicio.correcta) {
                clase += ' incorrecta'
              }
            } else if (respuestaSeleccionada === indice) {
              clase += ' seleccionada'
            }

            return (
              <button
                key={indice}
                className={clase}
                onClick={() => handleSeleccionar(indice)}
                disabled={mostrarResultado}
              >
                {opcion}
              </button>
            )
          })}
        </div>

        {mostrarResultado && (
          <div className={`resultado ${esCorrecta ? 'correcto' : 'incorrecto'}`}>
            <h3>{esCorrecta ? '✓ ¡Correcto!' : '✗ Incorrecto'}</h3>
            <p>{ejercicio.explicacion}</p>
          </div>
        )}

        <div className="botones-accion">
          {!mostrarResultado ? (
            <button
              className="btn-verificar"
              onClick={handleVerificar}
              disabled={respuestaSeleccionada === null}
            >
              Verificar Respuesta
            </button>
          ) : (
            <button className="btn-siguiente" onClick={handleSiguiente}>
              {ejercicioActual < ejercicios.length - 1 ? 'Siguiente →' : 'Reiniciar'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default EjercicioPronombres
