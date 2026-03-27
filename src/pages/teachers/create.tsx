import React from "react";
import { Create, useForm } from "@refinedev/antd";
import { Form, Input } from "antd";
import type { Teacher } from "../../types";

export const TeacherCreate: React.FC = () => {
  const { formProps, saveButtonProps } = useForm<Teacher>();

  return (
    <Create saveButtonProps={saveButtonProps} title="Add Teacher" breadcrumb={false}>
      <Form {...formProps} layout="vertical" style={{ maxWidth: 480 }}>
        <Form.Item label="First Name" name="firstName" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Last Name" name="lastName" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, type: "email" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="Phone" name="phone">
          <Input />
        </Form.Item>
      </Form>
    </Create>
  );
};
