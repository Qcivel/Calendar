
import './App.css'
import Day from './Day.jsx'
import FormCalendar from './FormCalendar'

const MONTH = ['Janvier','Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Aout', 'Septembre', 'Octobre', 'Novembre', 'Decembre']

const DAY = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']

const DAY_LETTER = DAY.map(letter =>letter[0])

console.log(DAY_LETTER)

function App() {
  const ROW = []

  function handleSubmit(event){
    event.preventDefault()
    const INPUT = document.querySelectorAll("input")
    INPUT.forEach(element=>console.log(element.value))
  }

  function handleClick(event){
    const DIV_DAYS = document.querySelectorAll(".days div")
    DIV_DAYS.forEach(day=> day.classList.contains("selected") ? day.classList.remove("selected") : null)
    event.target.classList.toggle("selected")
  }
  for(let j = 1 ; j< 32 ; j++ ){
    ROW.push(<Day jour={j} className={"backgroundOrange"} onClick={event=>handleClick(event)}/>)
  }
  return (
    <>
      <FormCalendar onSubmit={event=>handleSubmit(event)}/>
      <article className='card'>
        <Day jour={MONTH[9]} className='mounth'/>
        <section className='grid-7' >
          {DAY_LETTER.map((element,index)=>{
            return <Day jour={element} className={""} key={index} />
          })}
        </section>
        <section className='grid-7 days'>
          {ROW.map((element, index)=>{
            return <Day jour={element} className={""} key={index}/>
          })}
        </section>
      </article>
    </>
  )
}

export default App
