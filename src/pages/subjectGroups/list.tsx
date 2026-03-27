import React from "react";
import { useTable, DeleteButton, EditButton } from "@refinedev/antd";
import { useList } from "@refinedev/core";
import { Table, Space, Typography, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import type { SubjectGroup, Subject } from "../../types";

const { Title } = Typography;

export const SubjectGroupList: React.FC = () => {
  const navigate = useNavigate();
  const { tableProps } = useTable<SubjectGroup>({
    resource: "subject-groups",
    syncWithLocation: true,
  });

  const { data: subjectsData } = useList<Subject>({
    resource: "subjects",
    pagination: { mode: "off" },
  });

  const countByGroup = (subjectsData?.data ?? []).reduce<Record<string, number>>((acc, s) => {
    acc[s.groupId] = (acc[s.groupId] ?? 0) + 1;
    return acc;
  }, {});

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
          Subject Groups
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/subject-groups/create")}
        >
          Add Group
        </Button>
      </div>

      <Table {...tableProps} rowKey="id" bordered style={{ background: "#fff" }}>
        <Table.Column title="Name" dataIndex="name" />
        <Table.Column
          title="Subjects"
          render={(_: unknown, record: SubjectGroup) => countByGroup[record.id] ?? 0}
        />
        <Table.Column
          title="Actions"
          render={(_: unknown, record: SubjectGroup) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record.id} />
              <DeleteButton hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </div>
  );
};
