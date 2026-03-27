import React from "react";
import { useTable, DeleteButton, EditButton, ShowButton } from "@refinedev/antd";
import { useList } from "@refinedev/core";
import { Table, Space, Typography, Button, Tag } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import type { Subject, SubjectGroup, Teacher } from "../../types";

const { Title } = Typography;

export const SubjectList: React.FC = () => {
  const navigate = useNavigate();
  const { tableProps } = useTable<Subject>({ resource: "subjects", syncWithLocation: true });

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

  const groupMap = Object.fromEntries((groupsData?.data ?? []).map((g) => [g.id, g.name]));
  const subjectMap = Object.fromEntries(
    (subjectsData?.data ?? []).map((s) => [s.id, `${s.code} — ${s.name}`])
  );
  const teacherMap = Object.fromEntries(
    (teachersData?.data ?? []).map((t) => [t.id, `${t.firstName} ${t.lastName}`])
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
          Subjects
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/subjects/create")}
        >
          Add Subject
        </Button>
      </div>

      <Table {...tableProps} rowKey="id" bordered style={{ background: "#fff" }}>
        <Table.Column title="Code" dataIndex="code" width={100} />
        <Table.Column title="Name" dataIndex="name" />
        <Table.Column
          title="Group"
          dataIndex="groupId"
          render={(groupId: string) => groupMap[groupId] ?? "—"}
        />
        <Table.Column
          title="Prerequisite"
          dataIndex="prerequisiteId"
          render={(id: string) =>
            id ? (
              <Tag color="orange">{subjectMap[id] ?? id}</Tag>
            ) : (
              <span style={{ color: "#bbb" }}>None</span>
            )
          }
        />
        <Table.Column
          title="Teachers"
          dataIndex="teacherIds"
          render={(ids: string[]) =>
            Array.isArray(ids) && ids.length > 0 ? (
              <Space wrap>
                {ids.map((id) => (
                  <Tag key={id} color="blue">
                    {teacherMap[id] ?? id}
                  </Tag>
                ))}
              </Space>
            ) : (
              <span style={{ color: "#bbb" }}>None</span>
            )
          }
        />
        <Table.Column
          title="Actions"
          fixed="right"
          render={(_: unknown, record: Subject) => (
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
