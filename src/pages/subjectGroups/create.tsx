import React from "react";
import { Create, useForm } from "@refinedev/antd";
import { Form, Input } from "antd";
import type { SubjectGroup } from "../../types";

export const SubjectGroupCreate: React.FC = () => {
  const { formProps, saveButtonProps } = useForm<SubjectGroup>();

  return (
    <Create saveButtonProps={saveButtonProps} title="Add Subject Group" breadcrumb={false}>
      <Form {...formProps} layout="vertical" style={{ maxWidth: 400 }}>
        <Form.Item
          label="Group Name"
          name="name"
          rules={[{ required: true }]}
          extra="e.g. Mathematics, Sciences, Languages"
        >
          <Input />
        </Form.Item>
      </Form>
    </Create>
  );
};
