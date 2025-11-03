import { useEffect, useState } from 'react';
import { Button, message } from 'antd';
import StudentTable from '../../components/StudentTable';
import StudentFormModal from '../../components/StudentFormModal';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    const res = await fetch('/api/students');
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleEdit = (student) => {
    setEditingStudent(student);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
    if (res.ok) {
      message.success('Student deleted!');
      fetchStudents();
    }
  };

  return (
    <>
      <Button type="primary" onClick={() => { setEditingStudent(null); setModalOpen(true); }}>
        Add Student
      </Button>
      <StudentTable
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <StudentFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={fetchStudents}
        editing={editingStudent}
      />
    </>
  );
}
