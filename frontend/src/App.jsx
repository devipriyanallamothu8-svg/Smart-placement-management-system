import { useEffect, useState } from 'react'

const API = 'http://localhost:8080/api/students'

export default function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({ fullName: '', email: '', branch: 'CSE', cgpa: '' })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function loadStudents() {
    try {
      const response = await fetch(API)
      if (!response.ok) throw new Error('Could not load student records')
      setStudents(await response.json())
    } catch {
      setMessage('Backend not connected. Start the Spring Boot server and refresh.')
    }
  }

  useEffect(() => { loadStudents() }, [])

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function addStudent(event) {
    event.preventDefault()
    setMessage('')
    setLoading(true)
    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, cgpa: Number(form.cgpa) })
      })
      if (response.status === 409) throw new Error('This email is already registered.')
      if (!response.ok) throw new Error('Please check the details and try again.')
      setForm({ fullName: '', email: '', branch: 'CSE', cgpa: '' })
      setMessage('Student added successfully.')
      await loadStudents()
    } catch (error) {
      setMessage(error.message || 'Unable to connect to backend.')
    } finally {
      setLoading(false)
    }
  }

  async function deleteStudent(id) {
    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Could not delete this record.')
      setStudents(current => current.filter(student => student.id !== id))
      setMessage('Student record deleted.')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">SP</span><span>Smart Placement</span></div>
        <span className="top-note">STUDENT PORTAL</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR CAREER JOURNEY STARTS HERE</p>
        <h1>Smart Placement <span>Management</span></h1>
        <p>Manage student profiles and prepare for exciting career opportunities.</p>
      </section>

      <section className="stats">
        <article className="stat-card"><span>Total students</span><strong>{students.length}</strong></article>
        <article className="stat-card"><span>Portal status</span><strong className="online">● Connected*</strong></article>
      </section>

      <section className="content-grid">
        <form className="panel" onSubmit={addStudent}>
          <div className="panel-heading"><div><p className="eyebrow">PROFILE</p><h2>Add student</h2></div><span className="step">01</span></div>
          <label>Full name<input name="fullName" value={form.fullName} onChange={updateField} placeholder="Enter full name" required /></label>
          <label>Email address<input type="email" name="email" value={form.email} onChange={updateField} placeholder="name@example.com" required /></label>
          <div className="two-col">
            <label>Branch<select name="branch" value={form.branch} onChange={updateField}><option>CSE</option><option>ECE</option><option>EEE</option><option>IT</option><option>MECH</option><option>CIVIL</option></select></label>
            <label>CGPA<input type="number" name="cgpa" min="0" max="10" step="0.01" value={form.cgpa} onChange={updateField} placeholder="0–10" required /></label>
          </div>
          <button disabled={loading}>{loading ? 'Saving...' : 'Add student profile'}</button>
          {message && <p className="message" role="status">{message}</p>}
        </form>

        <section className="panel records">
          <div className="panel-heading"><div><p className="eyebrow">DIRECTORY</p><h2>Student records</h2></div><span className="step">02</span></div>
          {students.length === 0 ? <div className="empty"><span>◎</span><strong>No student records yet</strong><p>Add a student profile to see it here.</p></div> :
            <div className="table-wrap"><table><thead><tr><th>Name</th><th>Branch</th><th>CGPA</th><th></th></tr></thead><tbody>
              {students.map(student => <tr key={student.id}><td><strong>{student.fullName}</strong><small>{student.email}</small></td><td>{student.branch}</td><td>{Number(student.cgpa).toFixed(2)}</td><td><button className="delete" onClick={() => deleteStudent(student.id)} aria-label={`Delete ${student.fullName}`}>Delete</button></td></tr>)}
            </tbody></table></div>}
        </section>
      </section>
      <footer>SMART PLACEMENT MANAGEMENT SYSTEM · React + Java Spring Boot + MySQL</footer>
    </main>
  )
}
