import React from "react";
import { Show } from "@refinedev/antd";
import { useShow, useList } from "@refinedev/core";
import { Descriptions, Tag, Space } from "antd";
import type { Teacher, Subject } from "../../types";

export const TeacherShow: React.FC = () => {
  const { queryResult } = useShow<Teacher>();
  const teacher = queryResult?.data?.data;

  const { data: subjectsData } = useList<Subject>({
    resource: "subjects",
    pagination: { mode: "off" },
  });

  const taughtSubjects = (subjectsData?.data ?? []).filter((s) =>
    (s.teacherIds ?? []).includes(teacher?.id ?? "")
  );

  return (
    <Show
      title={teacher ? `${teacher.firstName} ${teacher.lastName}` : "Teacher"}
      breadcrumb={false}
    >
      <Descriptions column={1} bordered size="small" style={{ maxWidth: 560 }}>
        <Descriptions.Item label="First Name">{teacher?.firstName}</Descriptions.Item>
        <Descriptions.Item label="Last Name">{teacher?.lastName}</Descriptions.Item>
        <Descriptions.Item label="Email">{teacher?.email}</Descriptions.Item>
        <Descriptions.Item label="Phone">{teacher?.phone || "—"}</Descriptions.Item>
        <Descriptions.Item label="Subjects Taught">
          {taughtSubjects.length > 0 ? (
            <Space wrap>
              {taughtSubjects.map((s) => (
                <Tag key={s.id} color="blue">
                  {s.code} — {s.name}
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
