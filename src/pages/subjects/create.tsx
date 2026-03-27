import React from "react";
import { Create, useForm } from "@refinedev/antd";
import { useList } from "@refinedev/core";
import { Form, Input, Select } from "antd";
import type { Subject, SubjectGroup, Teacher } from "../../types";

export const SubjectCreate: React.FC = () => {
  const { formProps, saveButtonProps } = useForm<Subject>();

  const { data: groupsData } = useList<SubjectGroup>({
    resource: "subject-groups",
    pagination: { mode: "off" },
  });
  const { data: subjectsData } = useList<Subject>({
    resource: "subjects",
    pagination: { mode: "off" },
  });
  const { data: teachersData } = useList<Teacher>({
    resource: "teachers",
    pagination: { mode: "off" },
  });

  const groupOptions = (groupsData?.data ?? []).map((g) => ({ label: g.name, value: g.id }));
  const subjectOptions = (subjectsData?.data ?? []).map((s) => ({
    label: `${s.code} — ${s.name}`,
    value: s.id,
  }));
  const teacherOptions = (teachersData?.data ?? []).map((t) => ({
    label: `${t.firstName} ${t.lastName}`,
    value: t.id,
  }));

  return (
    <Create saveButtonProps={saveButtonProps} title="Add Subject" breadcrumb={false}>
      <Form {...formProps} layout="vertical" style={{ maxWidth: 600 }}>
        <Form.Item
          label="Class Code"
          name="code"
          rules={[{ required: true }]}
          extra="e.g. MATH101"
        >
          <Input />
        </Form.Item>
        <Form.Item label="Name" name="name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Description" name="description">
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item label="Subject Group" name="groupId" rules={[{ required: true }]}>
          <Select options={groupOptions} placeholder="Select a group" />
        </Form.Item>
        <Form.Item label="Prerequisite" name="prerequisiteId">
          <Select
            options={subjectOptions}
            placeholder="None (optional)"
            allowClear
          />
        </Form.Item>
        <Form.Item label="Teachers" name="teacherIds">
          <Select options={teacherOptions} mode="multiple" placeholder="Assign teachers" />
        </Form.Item>
      </Form>
    </Create>
  );
};
