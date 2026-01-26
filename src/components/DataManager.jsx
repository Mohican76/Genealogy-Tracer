const DataManager = ({ people, onImport, onClear }) => {
  const handleExport = () => {
    const dataStr = JSON.stringify(people, null, 2)
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `family-tree-${Date.now()}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result)
          onImport(data)
          alert('Family tree imported successfully!')
        } catch (error) {
          alert('Error importing file. Please check the file format.')
        }
      }
      reader.readAsText(file)
    }
  }

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all family data? This cannot be undone!')) {
      onClear()
    }
  }

  return (
    <div className="data-manager">
      <button onClick={handleExport} className="btn btn-secondary" disabled={people.length === 0}>
        📥 Export Data
      </button>
      
      <label className="btn btn-secondary">
        📤 Import Data
        <input
          type="file"
          accept=".json"
          onChange={handleImport}
          style={{ display: 'none' }}
        />
      </label>

      <button onClick={handleClear} className="btn btn-danger" disabled={people.length === 0}>
        🗑️ Clear All
      </button>
    </div>
  )
}

export default DataManager
