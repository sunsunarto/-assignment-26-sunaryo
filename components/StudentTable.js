import { Table, Button, Popconfirm } from 'antd';

export default function StudentTable({ students, onEdit, onDelete }) {
  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age' },
    {
      title: 'Actions',
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => onEdit(record)}>Edit</Button>
          <Popconfirm
            title="Are you sure to delete this student?"
            onConfirm={() => onDelete(record.id)}
          >
            <Button type="link" danger>Delete</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <Table
      dataSource={students}
      columns={columns}
      rowKey="id"
      style={{ marginTop: 20 }}
    />
  );
}
