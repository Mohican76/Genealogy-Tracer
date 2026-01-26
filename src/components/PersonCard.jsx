const PersonCard = ({ person, onAddParent, onAddSibling, onAddChild, onEdit, onDelete }) => {
  return (
    <div className="person-card">
      <div className="person-header">
        <h3>{person.fullName || 'Unnamed'}</h3>
        <div className="person-actions">
          <button onClick={onEdit} className="btn-icon" title="Edit">✏️</button>
          <button onClick={onDelete} className="btn-icon" title="Delete">🗑️</button>
        </div>
      </div>

      <div className="person-info">
        {person.placeOfBirth && <p><strong>Birth Place:</strong> {person.placeOfBirth}</p>}
        {person.hospitalBornIn && <p><strong>Hospital:</strong> {person.hospitalBornIn}</p>}
        {person.firstKnownAddress && <p><strong>First Address:</strong> {person.firstKnownAddress}</p>}
        {person.lastKnownAddress && <p><strong>Last Address:</strong> {person.lastKnownAddress}</p>}
        {person.firstSchool && <p><strong>First School:</strong> {person.firstSchool}</p>}
        {person.lastSchool && <p><strong>Last School:</strong> {person.lastSchool}</p>}
        {person.causeOfDeath && <p><strong>Cause of Death:</strong> {person.causeOfDeath}</p>}
        {person.siblings && <p><strong>Siblings:</strong> {person.siblings}</p>}
      </div>

      <div className="person-buttons">
        <button onClick={onAddParent} className="btn btn-small">+ Parent</button>
        <button onClick={onAddSibling} className="btn btn-small">+ Sibling</button>
        <button onClick={onAddChild} className="btn btn-small">+ Child</button>
      </div>
    </div>
  )
}

export default PersonCard
