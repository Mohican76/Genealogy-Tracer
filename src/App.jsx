import { useState, useEffect } from 'react'
import FamilyTree from './components/FamilyTree'
import PersonForm from './components/PersonForm'
import DataManager from './components/DataManager'

function App() {
  const [people, setPeople] = useState([])
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formMode, setFormMode] = useState('add') // 'add' or 'edit'
  const [relationshipType, setRelationshipType] = useState(null) // 'parent', 'sibling', 'child'

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('familyTreeData')
    if (saved) {
      setPeople(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage whenever people changes
  useEffect(() => {
    localStorage.setItem('familyTreeData', JSON.stringify(people))
  }, [people])

  const addPerson = (personData) => {
    const newPerson = {
      id: Date.now().toString(),
      ...personData,
      parentIds: [],
      childIds: [],
      siblingIds: []
    }

    if (selectedPerson && relationshipType) {
      // Handle relationships
      if (relationshipType === 'parent') {
        newPerson.childIds = [selectedPerson.id]
        const updatedPeople = people.map(p => 
          p.id === selectedPerson.id 
            ? { ...p, parentIds: [...p.parentIds, newPerson.id] }
            : p
        )
        setPeople([...updatedPeople, newPerson])
      } else if (relationshipType === 'child') {
        newPerson.parentIds = [selectedPerson.id]
        const updatedPeople = people.map(p => 
          p.id === selectedPerson.id 
            ? { ...p, childIds: [...p.childIds, newPerson.id] }
            : p
        )
        setPeople([...updatedPeople, newPerson])
      } else if (relationshipType === 'sibling') {
        newPerson.siblingIds = [selectedPerson.id]
        newPerson.parentIds = selectedPerson.parentIds
        const updatedPeople = people.map(p => 
          p.id === selectedPerson.id 
            ? { ...p, siblingIds: [...p.siblingIds, newPerson.id] }
            : p
        )
        setPeople([...updatedPeople, newPerson])
      }
    } else {
      // First person added
      setPeople([newPerson])
    }

    setIsFormOpen(false)
    setSelectedPerson(null)
    setRelationshipType(null)
  }

  const updatePerson = (personData) => {
    const updatedPeople = people.map(p => 
      p.id === selectedPerson.id ? { ...selectedPerson, ...personData } : p
    )
    setPeople(updatedPeople)
    setIsFormOpen(false)
    setSelectedPerson(null)
  }

  const deletePerson = (id) => {
    if (window.confirm('Are you sure you want to delete this person?')) {
      setPeople(people.filter(p => p.id !== id))
    }
  }

  const openAddForm = (person, type) => {
    setSelectedPerson(person)
    setRelationshipType(type)
    setFormMode('add')
    setIsFormOpen(true)
  }

  const openEditForm = (person) => {
    setSelectedPerson(person)
    setFormMode('edit')
    setIsFormOpen(true)
  }

  const handleImport = (data) => {
    setPeople(data)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>👨‍👩‍👧‍👦 Genealogy Family Tracer</h1>
        <p>Document and visualize your family history</p>
      </header>

      <main className="app-main">
        <DataManager 
          people={people} 
          onImport={handleImport}
          onClear={() => setPeople([])}
        />

        {people.length === 0 ? (
          <div className="empty-state">
            <h2>Start Your Family Tree</h2>
            <p>Add yourself or a family member to begin</p>
            <button 
              className="btn btn-primary"
              onClick={() => {
                setSelectedPerson(null)
                setRelationshipType(null)
                setFormMode('add')
                setIsFormOpen(true)
              }}
            >
              Add First Person
            </button>
          </div>
        ) : (
          <FamilyTree 
            people={people}
            onAddRelative={openAddForm}
            onEdit={openEditForm}
            onDelete={deletePerson}
          />
        )}

        {isFormOpen && (
          <PersonForm
            person={formMode === 'edit' ? selectedPerson : null}
            onSubmit={formMode === 'edit' ? updatePerson : addPerson}
            onCancel={() => {
              setIsFormOpen(false)
              setSelectedPerson(null)
              setRelationshipType(null)
            }}
            relationshipType={relationshipType}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Built by Gerald | Portfolio Project</p>
      </footer>
    </div>
  )
}

export default App
