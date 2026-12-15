import { useState, useEffect } from 'react'
import Filter from "./components/Filter";
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';
import personService from './services/persons';
import Notification from './components/Notification';

const App = () => {
  const [persons, setPersons] = useState([])
  const [newFilter, setNewFilter] = useState('')
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [successMessage, setSuccessMessage] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
  personService
    .getAll()
    .then(initialPersons => {
      setPersons(initialPersons)
  })
  }, [])

  const addPerson = (event) => {
    event.preventDefault ()
    if (newName.trim() === '' || newNumber.trim() === '') {
      alert('Both name and number are required')
      return
    }
    const personExist = persons.find(person => person.name.toLowerCase() === newName.toLowerCase())
    if (personExist) {
      if (window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        const updateNum = {...personExist, number: newNumber}
        personService
          .update(personExist.id, updateNum)
          .then(returnedPerson => {
            setPersons(persons.map(person => personExist.id === person.id ? returnedPerson : person))
            setSuccessMessage(
              `The phonenumber for ${personExist.name} has  been updated`
            )
            setTimeout(() => {
                setSuccessMessage(null)
              }, 5000)
          })

          .catch(() => {
            setErrorMessage(
              `Information of '${personExist.name}' has already been removed from server`
            )
            setTimeout(() => {
              setErrorMessage(null)
            }, 5000)
         
            setPersons(persons.filter(n => n.id !== personExist.id))
          })
          .finally(() => {
            setNewName('')
            setNewNumber('')
          }) 
      }
      return
    }
    const datePerson = {
      name: newName,
      number: newNumber
    }

    personService
    .create(datePerson)
    .then(returnedPerson => {
      setPersons(persons.concat(returnedPerson))
      setSuccessMessage(`Added ${datePerson.name}`)
      setTimeout(() => {
        setSuccessMessage(null)
      }, 5000)
      setNewName('')
      setNewNumber('')
    })
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }
  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }
  const handleFilterChange = (event) => {
    setNewFilter(event.target.value)
  }

  const filterList = persons.filter((person) => person.name.toLowerCase().includes(newFilter.toLowerCase()) );

  const deletePerson = id => {
    const person = persons.find(n => n.id === id)
    if (window.confirm(`Delete '${person.name}'?`)) {
    
      personService
      .remove(id)
      .then(() => {
        setPersons(persons.filter(n => n.id !==id))
      })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={successMessage} messageType="success" />
      <Notification message={errorMessage} messageType="error" />
      <Filter value={newFilter} onChange={handleFilterChange} />
      <PersonForm newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange} addPerson={addPerson} />
      <Persons
        filterList={filterList}
        deletePerson={deletePerson}
      />
    </div>
  )
}

export default App;