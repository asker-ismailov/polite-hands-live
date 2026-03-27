import React from "react";
import { useList } from "@refinedev/core";
import { Card, Col, Row, Statistic, Typography, Space } from "antd";
import { TeamOutlined, BookOutlined, AppstoreOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const OFFICE_BLUE = "#2b579a";

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const { data: teachersData } = useList({ resource: "teachers", pagination: { mode: "off" } });
  const { data: groupsData } = useList({
    resource: "subject-groups",
    pagination: { mode: "off" },
  });
  const { data: subjectsData } = useList({ resource: "subjects", pagination: { mode: "off" } });

  const stats = [
    {
      title: "Teachers",
      value: teachersData?.total ?? 0,
      icon: <TeamOutlined style={{ fontSize: 30, color: OFFICE_BLUE }} />,
      path: "/teachers",
      bg: "#e8f0fb",
    },
    {
      title: "Subject Groups",
      value: groupsData?.total ?? 0,
      icon: <AppstoreOutlined style={{ fontSize: 30, color: "#107c41" }} />,
      path: "/subject-groups",
      bg: "#e8f5e9",
    },
    {
      title: "Subjects",
      value: subjectsData?.total ?? 0,
      icon: <BookOutlined style={{ fontSize: 30, color: "#c55a11" }} />,
      path: "/subjects",
      bg: "#fff3e8",
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0, color: "#1e1e1e" }}>
          Dashboard
        </Title>
        <Text type="secondary">Overview of your school management system</Text>
      </div>

      <Row gutter={[16, 16]}>
        {stats.map((stat) => (
          <Col xs={24} sm={8} key={stat.title}>
            <Card
              hoverable
              onClick={() => navigate(stat.path)}
              style={{ borderRadius: 4, border: "1px solid #e0e0e0", cursor: "pointer" }}
            >
              <Space align="start">
                <div
                  style={{
                    background: stat.bg,
                    borderRadius: 8,
                    padding: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {stat.icon}
                </div>
                <Statistic
                  title={<span style={{ color: "#666", fontSize: 13 }}>{stat.title}</span>}
                  value={stat.value}
                  valueStyle={{ fontSize: 34, fontWeight: 700, color: "#1e1e1e" }}
                />
              </Space>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};
