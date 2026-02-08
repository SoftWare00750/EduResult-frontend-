import { useState } from "react";
import { LoadScreen } from "./components/LoadScreen";
import { LoginPage } from "./components/LoginPage";
import { TeacherSignupPage } from "./components/TeacherSignupPage";
import { ParentSignupPage } from "./components/ParentSignupPage";
import { AdminDashboard } from "./components/AdminDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ParentDashboard } from "./components/ParentDashboard";
import { SettingsPage } from "./components/SettingsPage";
import { Toaster } from "./components/ui/sonner";

export type UserRole = "admin" | "teacher" | "parent" | null;

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  assignedClass?: string;
  wardClasses?: string[];
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<
    | "login"
    | "teacher-signup"
    | "parent-signup"
    | "dashboard"
    | "settings"
  >("login");
  const [currentUser, setCurrentUser] = useState<User | null>(
    null,
  );

  // Simulate loading
  useState(() => {
    setTimeout(() => setIsLoading(false), 2000);
  });

  const handleLogin = (email: string, password: string) => {
    // Mock login logic
    if (email === "admin@school.com") {
      setCurrentUser({
        id: "1",
        name: "Admin User",
        email,
        role: "admin",
      });
      setCurrentPage("dashboard");
    } else if (email.includes("teacher")) {
      setCurrentUser({
        id: "2",
        name: "John Teacher",
        email,
        role: "teacher",
        assignedClass: "Primary 3",
      });
      setCurrentPage("dashboard");
    } else if (email.includes("parent")) {
      setCurrentUser({
        id: "3",
        name: "Mary Parent",
        email,
        role: "parent",
        wardClasses: ["KG1", "Primary 2"],
      });
      setCurrentPage("dashboard");
    }
  };

  const handleTeacherSignup = (data: any) => {
    setCurrentUser({
      id: Math.random().toString(),
      name: data.name,
      email: data.email,
      role: "teacher",
      assignedClass: data.assignedClass,
    });
    setCurrentPage("dashboard");
  };

  const handleParentSignup = (data: any) => {
    setCurrentUser({
      id: Math.random().toString(),
      name: data.name,
      email: data.email,
      role: "parent",
      wardClasses: data.wardClasses,
    });
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage("login");
  };

  if (isLoading) {
    return <LoadScreen />;
  }

  if (currentPage === "login") {
    return (
      <>
        <LoginPage
          onLogin={handleLogin}
          onTeacherSignup={() =>
            setCurrentPage("teacher-signup")
          }
          onParentSignup={() => setCurrentPage("parent-signup")}
        />
        <Toaster />
      </>
    );
  }

  if (currentPage === "teacher-signup") {
    return (
      <>
        <TeacherSignupPage
          onSignup={handleTeacherSignup}
          onBackToLogin={() => setCurrentPage("login")}
        />
        <Toaster />
      </>
    );
  }

  if (currentPage === "parent-signup") {
    return (
      <>
        <ParentSignupPage
          onSignup={handleParentSignup}
          onBackToLogin={() => setCurrentPage("login")}
        />
        <Toaster />
      </>
    );
  }

  if (currentPage === "settings" && currentUser) {
    return (
      <>
        <SettingsPage
          user={currentUser}
          onBack={() => setCurrentPage("dashboard")}
          onLogout={handleLogout}
          onUpdateUser={(updatedUser) =>
            setCurrentUser(updatedUser)
          }
        />
        <Toaster />
      </>
    );
  }

  if (currentPage === "dashboard" && currentUser) {
    if (currentUser.role === "admin") {
      return (
        <>
          <AdminDashboard
            user={currentUser}
            onNavigate={(page) => setCurrentPage(page as any)}
            onLogout={handleLogout}
          />
          <Toaster />
        </>
      );
    }

    if (currentUser.role === "teacher") {
      return (
        <>
          <TeacherDashboard
            user={currentUser}
            onNavigate={(page) => setCurrentPage(page as any)}
            onLogout={handleLogout}
          />
          <Toaster />
        </>
      );
    }

    if (currentUser.role === "parent") {
      return (
        <>
          <ParentDashboard
            user={currentUser}
            onNavigate={(page) => setCurrentPage(page as any)}
            onLogout={handleLogout}
          />
          <Toaster />
        </>
      );
    }
  }

  return (
    <LoginPage
      onLogin={handleLogin}
      onTeacherSignup={() => setCurrentPage("teacher-signup")}
      onParentSignup={() => setCurrentPage("parent-signup")}
    />
  );
}