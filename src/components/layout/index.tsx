import React from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Layout, Avatar, Dropdown, Typography, Space } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  BookOutlined,
  TeamOutlined,
  AppstoreOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { useGetIdentity, useLogout } from "@refinedev/core";

const { Header, Content } = Layout;
const { Text } = Typography;

const OFFICE_BLUE = "#2b579a";

const TABS = [
  { key: "home", label: "Home", icon: <HomeOutlined />, path: "/" },
  { key: "teachers", label: "Teachers", icon: <TeamOutlined />, path: "/teachers" },
  {
    key: "subject-groups",
    label: "Subject Groups",
    icon: <AppstoreOutlined />,
    path: "/subject-groups",
  },
  { key: "subjects", label: "Subjects", icon: <BookOutlined />, path: "/subjects" },
];

function getActiveKey(pathname: string): string {
  if (pathname.startsWith("/teachers")) return "teachers";
  if (pathname.startsWith("/subject-groups")) return "subject-groups";
  if (pathname.startsWith("/subjects")) return "subjects";
  return "home";
}

export const OfficeLayout: React.FC = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { data: identity } = useGetIdentity<{ name: string; avatar: string }>();
  const { mutate: logout } = useLogout();

  const activeKey = getActiveKey(pathname);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Title bar */}
      <Header
        style={{
          background: OFFICE_BLUE,
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 46,
          lineHeight: "46px",
        }}
      >
        <Space>
          <BookOutlined style={{ color: "#fff", fontSize: 17 }} />
          <Text style={{ color: "#fff", fontSize: 15, fontWeight: 700, letterSpacing: 0.3 }}>
            School Management System
          </Text>
        </Space>

        <Dropdown
          menu={{
            items: [
              {
                key: "logout",
                icon: <LogoutOutlined />,
                label: "Sign Out",
                onClick: () => logout(),
              },
            ],
          }}
          placement="bottomRight"
        >
          <Space style={{ cursor: "pointer" }}>
            <Avatar
              src={identity?.avatar}
              icon={<UserOutlined />}
              size={26}
              style={{ background: "rgba(255,255,255,0.25)" }}
            />
            <Text style={{ color: "#fff", fontSize: 13 }}>{identity?.name ?? "User"}</Text>
          </Space>
        </Dropdown>
      </Header>

      {/* Ribbon tabs */}
      <div style={{ background: OFFICE_BLUE, display: "flex", paddingLeft: 8 }}>
        {TABS.map((tab) => {
          const isActive = activeKey === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => navigate(tab.path)}
              style={{
                background: isActive ? "#fff" : "transparent",
                color: isActive ? OFFICE_BLUE : "rgba(255,255,255,0.88)",
                border: "none",
                padding: "6px 18px",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                display: "flex",
                alignItems: "center",
                gap: 6,
                borderRadius: "3px 3px 0 0",
                marginTop: 4,
                marginRight: 2,
                transition: "background 0.1s, color 0.1s",
                outline: "none",
                fontFamily: "inherit",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      <Content
        style={{
          background: "#f3f2f1",
          padding: 24,
          minHeight: "calc(100vh - 88px)",
        }}
      >
        <Outlet />
      </Content>
    </Layout>
  );
};
