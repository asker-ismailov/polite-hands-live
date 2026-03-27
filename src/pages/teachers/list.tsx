import React from "react";
import { useTable, DeleteButton, EditButton, ShowButton } from "@refinedev/antd";
import { useList } from "@refinedev/core";
import { Table, Space, Typography, Button, Tag } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import type { Teacher, Subject } from "../../types";

const { Title } = Typography;

export const TeacherList: React.FC = () => {
  const navigate = useNavigate();
  const { tableProps } = useTable<Teacher>({ resource: "teachers", syncWithLocation: true });

  const { data: subjectsData } = useList<Subject>({
    resource: "subjects",
    pagination: { mode: "off" },
  });

  const subjectsByTeacher = (subjectsData?.data ?? []).reduce<Record<string, Subject[]>>(
    (acc, subject) => {
      (subject.teacherIds ?? []).forEach((tid) => {
        if (!acc[tid]) acc[tid] = [];
        acc[tid].push(subject);
      });
      return acc;
    },
    {}
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          Teachers
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/teachers/create")}
        >
          Add Teacher
        </Button>
      </div>

      <Table {...tableProps} rowKey="id" bordered style={{ background: "#fff" }}>
        <Table.Column title="First Name" dataIndex="firstName" />
        <Table.Column title="Last Name" dataIndex="lastName" />
        <Table.Column title="Email" dataIndex="email" />
        <Table.Column title="Phone" dataIndex="phone" render={(v) => v || "—"} />
        <Table.Column
          title="Subjects"
          render={(_: unknown, record: Teacher) => {
            const subjects = subjectsByTeacher[record.id] ?? [];
            if (subjects.length === 0)
              return <span style={{ color: "#999" }}>None</span>;
            return (
              <Space wrap>
                {subjects.map((s) => (
                  <Tag key={s.id} color="blue">
                    {s.code}
                  </Tag>
                ))}
              </Space>
            );
          }}
        />
        <Table.Column
          title="Actions"
          fixed="right"
          render={(_: unknown, record: Teacher) => (
            <Space>
              <ShowButton hideText size="small" recordItemId={record.id} />
              <EditButton hideText size="small" recordItemId={record.id} />
              <DeleteButton hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </div>
  );
};
