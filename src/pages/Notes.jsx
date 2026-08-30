import React, { useEffect, useState } from 'react'
import DashboardLayout from '../components/Layout/DashboardLayout'
import NoteCard from '../components/Notes/NoteCard'
import NoteForm from '../components/Notes/NoteForm'
import Modal from '../components/Common/Modal'
import EmptyState from '../components/Common/EmptyState'
import Loader from '../components/Common/Loader'
import useAuth from '../hooks/useAuth'
import { getApplications } from '../services/applicationService'
import { getNotes, createNote, updateNote, deleteNote } from '../services/notesService'

const Notes = () => {
  const { currentUser } = useAuth()
  const [notes, setNotes] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showFormModal, setShowFormModal] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  const fetchData = async () => {
    setLoading(true)
    setError('')
    try {
      const [notesData, apps] = await Promise.all([
        getNotes(currentUser.id),
        getApplications(currentUser.id),
      ])
      setNotes(notesData)
      setApplications(apps)
    } catch (err) {
      setError('Unable to load notes.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (currentUser) fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser])

  const getApplicationLabel = (appId) => {
    const app = applications.find((a) => a.id === appId)
    return app ? `${app.company} — ${app.jobTitle}` : null
  }

  const handleAdd = () => {
    setEditingNote(null)
    setShowFormModal(true)
  }

  const handleEdit = (note) => {
    setEditingNote(note)
    setShowFormModal(true)
  }

  const handleFormSubmit = async (form) => {
    const today = new Date().toISOString().slice(0, 10)
    try {
      if (editingNote) {
        await updateNote(editingNote.id, { ...form, updatedAt: today })
      } else {
        await createNote({
          id: `note${Date.now()}`,
          userId: currentUser.id,
          ...form,
          createdAt: today,
          updatedAt: today,
        })
      }
      setShowFormModal(false)
      fetchData()
    } catch (err) {
      setError('Unable to save note.')
    }
  }

  const handleDelete = async () => {
    try {
      await deleteNote(deleteId)
      setNotes((prev) => prev.filter((n) => n.id !== deleteId))
    } catch (err) {
      setError('Unable to delete note.')
    } finally {
      setDeleteId(null)
    }
  }

  return (
    <DashboardLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Notes</h3>
          <p className="text-muted mb-0">Keep track of everything related to your job search.</p>
        </div>
        <button className="btn btn-jh-primary" onClick={handleAdd}>
          <i className="bi bi-plus-lg me-1"></i> Add Note
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <Loader fullPage label="Loading notes..." />
      ) : notes.length === 0 ? (
        <EmptyState
          icon="bi-journal-text"
          title="No notes yet."
          description="Create your first note to capture interview prep or recruiter details."
          actionLabel="Add Note"
          onAction={handleAdd}
        />
      ) : (
        <div className="row g-3">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              applicationLabel={getApplicationLabel(note.relatedApplicationId)}
              onEdit={handleEdit}
              onDelete={setDeleteId}
            />
          ))}
        </div>
      )}

      <Modal
        show={showFormModal}
        title={editingNote ? 'Edit Note' : 'Add Note'}
        onClose={() => setShowFormModal(false)}
        hideFooter
      >
        <NoteForm
          initialData={editingNote}
          applications={applications}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowFormModal(false)}
        />
      </Modal>

      <Modal
        show={!!deleteId}
        title="Delete Note"
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        confirmText="Delete"
      >
        Are you sure you want to delete this note? This action cannot be undone.
      </Modal>
    </DashboardLayout>
  )
}

export default Notes
