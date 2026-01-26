import PersonCard from './PersonCard'

const FamilyTree = ({ people, onAddRelative, onEdit, onDelete }) => {
  // Find root people (those without parents)
  const rootPeople = people.filter(p => p.parentIds.length === 0)

  const renderPerson = (person, level = 0) => {
    const children = people.filter(p => p.parentIds.includes(person.id))
    const siblings = people.filter(p => p.siblingIds.includes(person.id))

    return (
      <div key={person.id} className="tree-node" style={{ marginLeft: level * 40 }}>
        <PersonCard
          person={person}
          onAddParent={() => onAddRelative(person, 'parent')}
          onAddSibling={() => onAddRelative(person, 'sibling')}
          onAddChild={() => onAddRelative(person, 'child')}
          onEdit={() => onEdit(person)}
          onDelete={() => onDelete(person.id)}
        />
        
        {children.length > 0 && (
          <div className="children-container">
            {children.map(child => renderPerson(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="family-tree">
      <div className="tree-container">
        {rootPeople.map(person => renderPerson(person))}
      </div>
    </div>
  )
}

export default FamilyTree
