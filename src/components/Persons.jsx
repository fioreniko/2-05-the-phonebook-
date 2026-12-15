const Persons = ({filterList, deletePerson}) => {
  return (
    <>
      <h2>Numbers</h2>
      {filterList.map(person =>
        <div key={person.name}>
        {person.name} {person.number}
        <button onClick={()=>deletePerson(person.id)}>delete</button>
        </div>
      )}
    </>
  )
}

export default Persons;