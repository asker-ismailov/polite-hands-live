import React from "react";
import { Show } from "@refinedev/antd";
import { useShow, useList } from "@refinedev/core";
import { Descriptions, Tag, Space } from "antd";
import type { Subject, SubjectGroup, Teacher } from "../../types";

export const SubjectShow: React.FC = () => {
  const { queryResult } = useShow<Subject>();
  const subject = queryResult?.data?.data;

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
    <Show
      title={subject ? `${subject.code} — ${subject.name}` : "Subject"}
      breadcrumb={false}
    >
      <Descriptions column={1} bordered size="small" style={{ maxWidth: 600 }}>
        <Descriptions.Item label="Class Code">{subject?.code}</Descriptions.Item>
        <Descriptions.Item label="Name">{subject?.name}</Descriptions.Item>
        <Descriptions.Item label="Description">{subject?.description || "—"}</Descriptions.Item>
        <Descriptions.Item label="Group">
          {subject?.groupId ? groupMap[subject.groupId] ?? "—" : "—"}
        </Descriptions.Item>
        <Descriptions.Item label="Prerequisite">
          {subject?.prerequisiteId ? (
            <Tag color="orange">{subjectMap[subject.prerequisiteId] ?? subject.prerequisiteId}</Tag>
          ) : (
            <span style={{ color: "#999" }}>None</span>
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Teachers">
          {subject?.teacherIds && subject.teacherIds.length > 0 ? (
            <Space wrap>
              {subject.teacherIds.map((id) => (
                <Tag key={id} color="blue">
                  {teacherMap[id] ?? id}
                </Tag>
              ))}
            </Space>
          ) : (
            <span style={{ color: "#999" }}>None assigned</span>
          )}
        </Descriptions.Item>
      </Descriptions>
    </Show>
  );
};
