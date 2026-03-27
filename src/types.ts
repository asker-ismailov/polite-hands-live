export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export interface SubjectGroup {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  description?: string;
  groupId: string;
  prerequisiteId?: string;
  teacherIds: string[];
}
