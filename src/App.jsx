import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const addPerson = (event) => {
  event.preventDefault()

  // Check for duplicates
  const exists = persons.some(person => person.name === newName)

  if (exists) {
    alert(`${newName} is already added to phonebook`)
    return
  }

  // If not a duplicate, add to list
  setPersons(persons.concat({ name: newName }))
  setNewName('')
}

const addNumber = (event) => {
    event.preventDefault()

    const exists = persons.some(person => person.number === newNumber)

    if (exists) {
      alert(`${newNumber} is already added to phonebook`)
      return
    }

    setPersons(persons.concat({ number: newNumber }))
    setNewNumber('')
    }


const showAll = (filter) => {
  // Implement filtering logic here
    filter === ''
      ? setPersons(persons)
      : setPersons(persons.filter(person => person.name.toLowerCase().includes(filter.toLowerCase())));
}


  return (
        <div>
            <h2>Lookup</h2>
                <div>
                    filter shown with <input 
                    value={persons}
                    onChange={(event) => showAll(event.target.value)}
                    />
                </div>
            <h2>Phonebook</h2>
            <form onSubmit={addPerson}>
                <div>
                name: <input 
                    value={newName}
                    onChange={(event) => setNewName(event.target.value)}
                    />
                </div>
            </form>
            <form onSubmit={addNumber}>
                <div>number: <input 
                    value={newNumber}
                    onChange={(event) => setNewNumber(event.target.value)}
                    />
                </div>
                <div>
                    <button type="submit">add</button>
                </div>
        </form>
        <h2>Numbers</h2>
    </div>
    )
}


export default App;