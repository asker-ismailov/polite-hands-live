import React from "react";
import { Edit, useForm } from "@refinedev/antd";
import { Form, Input } from "antd";
import type { SubjectGroup } from "../../types";

export const SubjectGroupEdit: React.FC = () => {
  const { formProps, saveButtonProps } = useForm<SubjectGroup>();

  return (
    <Edit saveButtonProps={saveButtonProps} title="Edit Subject Group" breadcrumb={false}>
      <Form {...formProps} layout="vertical" style={{ maxWidth: 400 }}>
        <Form.Item label="Group Name" name="name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      </Form>
    </Edit>
  );
};
