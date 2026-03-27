import { Authenticated, Refine } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import { AuthPage, ErrorComponent, useNotificationProvider } from "@refinedev/antd";
import "@refinedev/antd/dist/reset.css";
import routerBindings, {
  CatchAllNavigate,
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router-v6";
import { App as AntdApp, ConfigProvider } from "antd";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { authProvider } from "./authProvider";
import { ColorModeContextProvider } from "./contexts/color-mode";
import { localDataProvider } from "./dataProvider";
import { OfficeLayout } from "./components/layout";
import { Dashboard } from "./pages/dashboard";
import { TeacherList } from "./pages/teachers/list";
import { TeacherCreate } from "./pages/teachers/create";
import { TeacherEdit } from "./pages/teachers/edit";
import { TeacherShow } from "./pages/teachers/show";
import { SubjectGroupList } from "./pages/subjectGroups/list";
import { SubjectGroupCreate } from "./pages/subjectGroups/create";
import { SubjectGroupEdit } from "./pages/subjectGroups/edit";
import { SubjectList } from "./pages/subjects/list";
import { SubjectCreate } from "./pages/subjects/create";
import { SubjectEdit } from "./pages/subjects/edit";
import { SubjectShow } from "./pages/subjects/show";

const OFFICE_BLUE = "#2b579a";

function App() {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ColorModeContextProvider>
          <AntdApp>
            <ConfigProvider
              theme={{
                token: { colorPrimary: OFFICE_BLUE, borderRadius: 3 },
              }}
            >
              <DevtoolsProvider>
                <Refine
                  dataProvider={localDataProvider}
                  notificationProvider={useNotificationProvider}
                  routerProvider={routerBindings}
                  authProvider={authProvider}
                  resources={[
                    {
                      name: "teachers",
                      list: "/teachers",
                      create: "/teachers/create",
                      edit: "/teachers/edit/:id",
                      show: "/teachers/show/:id",
                      meta: { label: "Teachers" },
                    },
                    {
                      name: "subject-groups",
                      list: "/subject-groups",
                      create: "/subject-groups/create",
                      edit: "/subject-groups/edit/:id",
                      meta: { label: "Subject Groups" },
                    },
                    {
                      name: "subjects",
                      list: "/subjects",
                      create: "/subjects/create",
                      edit: "/subjects/edit/:id",
                      show: "/subjects/show/:id",
                      meta: { label: "Subjects" },
                    },
                  ]}
                  options={{
                    syncWithLocation: true,
                    warnWhenUnsavedChanges: true,
                    useNewQueryKeys: true,
                    projectId: "9s8QbL-CumbPj-V1VDPy",
                  }}
                >
                  <Routes>
                    <Route
                      element={
                        <Authenticated
                          key="authenticated"
                          fallback={<CatchAllNavigate to="/login" />}
                        >
                          <OfficeLayout />
                        </Authenticated>
                      }
                    >
                      <Route index element={<Dashboard />} />

                      <Route path="/teachers">
                        <Route index element={<TeacherList />} />
                        <Route path="create" element={<TeacherCreate />} />
                        <Route path="edit/:id" element={<TeacherEdit />} />
                        <Route path="show/:id" element={<TeacherShow />} />
                      </Route>

                      <Route path="/subject-groups">
                        <Route index element={<SubjectGroupList />} />
                        <Route path="create" element={<SubjectGroupCreate />} />
                        <Route path="edit/:id" element={<SubjectGroupEdit />} />
                      </Route>

                      <Route path="/subjects">
                        <Route index element={<SubjectList />} />
                        <Route path="create" element={<SubjectCreate />} />
                        <Route path="edit/:id" element={<SubjectEdit />} />
                        <Route path="show/:id" element={<SubjectShow />} />
                      </Route>
                    </Route>

                    <Route
                      path="/login"
                      element={
                        <AuthPage
                          type="login"
                          title="School Management System"
                          formProps={{
                            initialValues: { email: "", password: "" },
                          }}
                        />
                      }
                    />
                    <Route path="*" element={<ErrorComponent />} />
                  </Routes>

                  <RefineKbar />
                  <UnsavedChangesNotifier />
                  <DocumentTitleHandler />
                </Refine>
                <DevtoolsPanel />
              </DevtoolsProvider>
            </ConfigProvider>
          </AntdApp>
        </ColorModeContextProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
