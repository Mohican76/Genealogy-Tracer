import { useState } from 'react'

const PersonForm = ({ person, onSubmit, onCancel, relationshipType }) => {
  const [formData, setFormData] = useState({
    fullName: person?.fullName || '',
    siblings: person?.siblings || '',
    placeOfBirth: person?.placeOfBirth || '',
    causeOfDeath: person?.causeOfDeath || '',
    firstKnownAddress: person?.firstKnownAddress || '',
    lastKnownAddress: person?.lastKnownAddress || '',
    hospitalBornIn: person?.hospitalBornIn || '',
    firstSchool: person?.firstSchool || '',
    lastSchool: person?.lastSchool || ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const getTitle = () => {
    if (person) return 'Edit Person'
    if (relationshipType === 'parent') return 'Add Parent'
    if (relationshipType === 'sibling') return 'Add Sibling'
    if (relationshipType === 'child') return 'Add Child'
    return 'Add Person'
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{getTitle()}</h2>
          <button onClick={onCancel} className="btn-close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="person-form">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter full name"
            />
          </div>

          <div className="form-group">
            <label>Brothers and Sisters</label>
            <input
              type="text"
              name="siblings"
              value={formData.siblings}
              onChange={handleChange}
              placeholder="List siblings"
            />
          </div>

          <div className="form-group">
            <label>Place of Birth</label>
            <input
              type="text"
              name="placeOfBirth"
              value={formData.placeOfBirth}
              onChange={handleChange}
              placeholder="City, State/Country"
            />
          </div>

          <div className="form-group">
            <label>Hospital Born In</label>
            <input
              type="text"
              name="hospitalBornIn"
              value={formData.hospitalBornIn}
              onChange={handleChange}
              placeholder="Hospital name"
            />
          </div>

          <div className="form-group">
            <label>First Known Address</label>
            <input
              type="text"
              name="firstKnownAddress"
              value={formData.firstKnownAddress}
              onChange={handleChange}
              placeholder="Street, City, State"
            />
          </div>

          <div className="form-group">
            <label>Last Known Address</label>
            <input
              type="text"
              name="lastKnownAddress"
              value={formData.lastKnownAddress}
              onChange={handleChange}
              placeholder="Street, City, State"
            />
          </div>

          <div className="form-group">
            <label>First School</label>
            <input
              type="text"
              name="firstSchool"
              value={formData.firstSchool}
              onChange={handleChange}
              placeholder="School name"
            />
          </div>

          <div className="form-group">
            <label>Last School</label>
            <input
              type="text"
              name="lastSchool"
              value={formData.lastSchool}
              onChange={handleChange}
              placeholder="School name"
            />
          </div>

          <div className="form-group">
            <label>Cause of Death</label>
            <input
              type="text"
              name="causeOfDeath"
              value={formData.causeOfDeath}
              onChange={handleChange}
              placeholder="Leave blank if living"
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {person ? 'Update' : 'Add'} Person
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PersonForm
