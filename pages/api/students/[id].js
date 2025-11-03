import students from './data';

export default function handler(req, res) {
  const id = parseInt(req.query.id);

  const index = students.findIndex(s => s.id === id);
  if (index === -1) return res.status(404).json({ error: "Student not found" });

  if (req.method === 'PUT') {
    const { name, age } = req.body;
    students[index] = { id, name, age };
    res.status(200).json(students[index]);
  } else if (req.method === 'DELETE') {
    const removed = students.splice(index, 1);
    res.status(200).json(removed[0]);
  } else {
    res.status(405).end();
  }
}
