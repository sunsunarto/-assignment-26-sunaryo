import students from './data';

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(students);
  } else if (req.method === 'POST') {
    const { name, age } = req.body;
    const newStudent = {
      id: students.length ? students[students.length - 1].id + 1 : 1,
      name,
      age,
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}
