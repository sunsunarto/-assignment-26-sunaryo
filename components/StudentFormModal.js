import { Modal, Form, Input, Button, message } from 'antd';
import { useEffect } from 'react';

export default function StudentFormModal({ open, onClose, onSuccess, editing }) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editing) {
      form.setFieldsValue(editing);
    } else {
      form.resetFields();
    }
  }, [editing]);

  const handleSubmit = async (values) => {
    const method = editing ? 'PUT' : 'POST';
    const url = editing ? `/api/students/${editing.id}` : '/api/students';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    if (res.ok) {
      message.success(editing ? 'Student updated!' : 'Student added!');
      form.resetFields();
      onClose();
      onSuccess();
    }
  };

  return (
    <Modal
      title={editing ? 'Edit Student' : 'Add Student'}
      open={open}
      onCancel={onClose}
      footer={null}
    >
      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="age" label="Age" rules={[{ required: true }]}>
          <Input type="number" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            {editing ? 'Update' : 'Submit'}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}
