import { useState } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Users, GraduationCap, FileText, RefreshCw, Trash2, Plus } from 'lucide-react';
import { User } from '../App';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

interface AdminDashboardProps {
  user: User;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const classes = ['KG1', 'KG2', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'];

export function AdminDashboard({ user, onNavigate, onLogout }: AdminDashboardProps) {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [teacherAuthCode, setTeacherAuthCode] = useState('123456');
  const [parentAuthCode, setParentAuthCode] = useState('654321');
  
  // Mock data
  const [teachers, setTeachers] = useState([
    { id: '1', name: 'John Smith', email: 'john@school.com', assignedClass: 'Primary 3', joinedDate: '2024-01-15' },
    { id: '2', name: 'Sarah Johnson', email: 'sarah@school.com', assignedClass: 'KG1', joinedDate: '2024-02-20' },
    { id: '3', name: 'Michael Brown', email: 'michael@school.com', assignedClass: 'Primary 5', joinedDate: '2024-01-10' },
  ]);

  const [parents, setParents] = useState([
    { id: '1', name: 'Mary Wilson', email: 'mary@email.com', wards: ['KG1', 'Primary 2'], joinedDate: '2024-01-20' },
    { id: '2', name: 'James Davis', email: 'james@email.com', wards: ['Primary 3'], joinedDate: '2024-02-15' },
    { id: '3', name: 'Linda Garcia', email: 'linda@email.com', wards: ['Primary 5', 'KG2'], joinedDate: '2024-01-25' },
  ]);

  const stats = {
    totalTeachers: teachers.length,
    totalParents: parents.length,
    totalStudents: 156,
    totalResults: 42,
  };

  const handleRegenerateCode = (type: 'teacher' | 'parent') => {
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    if (type === 'teacher') {
      setTeacherAuthCode(newCode);
      toast.success('Teacher auth code regenerated');
    } else {
      setParentAuthCode(newCode);
      toast.success('Parent auth code regenerated');
    }
  };

  const handleDeleteTeacher = (id: string) => {
    setTeachers(teachers.filter(t => t.id !== id));
    toast.success('Teacher removed successfully');
  };

  const handleDeleteParent = (id: string) => {
    setParents(parents.filter(p => p.id !== id));
    toast.success('Parent removed successfully');
  };

  const renderContent = () => {
    if (currentPage === 'dashboard') {
      return (
        <div className="space-y-6">
          <div>
            <h2>Dashboard Overview</h2>
            <p className="text-muted-foreground">Welcome back, {user.name}</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-[#E5E5E5]">
              <CardHeader className="pb-3">
                <CardDescription>Total Teachers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-[#111111]">{stats.totalTeachers}</div>
                  <Users className="w-8 h-8 text-[#111111]" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E5E5E5]">
              <CardHeader className="pb-3">
                <CardDescription>Total Parents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-[#111111]">{stats.totalParents}</div>
                  <Users className="w-8 h-8 text-[#111111]" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E5E5E5]">
              <CardHeader className="pb-3">
                <CardDescription>Total Students</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-[#111111]">{stats.totalStudents}</div>
                  <GraduationCap className="w-8 h-8 text-[#111111]" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E5E5E5]">
              <CardHeader className="pb-3">
                <CardDescription>Total Results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-[#111111]">{stats.totalResults}</div>
                  <FileText className="w-8 h-8 text-[#111111]" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Auth Codes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-[#E5E5E5]">
              <CardHeader>
                <CardTitle>Teacher Auth Code</CardTitle>
                <CardDescription>Share this code with new teachers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-mono font-bold tracking-wider bg-[#FAFAFA] px-4 py-2 rounded border border-[#E5E5E5]">
                    {teacherAuthCode}
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleRegenerateCode('teacher')}
                    className="border-[#E5E5E5]"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E5E5E5]">
              <CardHeader>
                <CardTitle>Parent Auth Code</CardTitle>
                <CardDescription>Share this code with new parents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-mono font-bold tracking-wider bg-[#FAFAFA] px-4 py-2 rounded border border-[#E5E5E5]">
                    {parentAuthCode}
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleRegenerateCode('parent')}
                    className="border-[#E5E5E5]"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    if (currentPage === 'teachers') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2>Manage Teachers</h2>
              <p className="text-muted-foreground">View and manage all teachers</p>
            </div>
          </div>

          <Card className="border-[#E5E5E5]">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Assigned Class</TableHead>
                    <TableHead>Joined Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teachers.map((teacher) => (
                    <TableRow key={teacher.id}>
                      <TableCell className="font-medium">{teacher.name}</TableCell>
                      <TableCell>{teacher.email}</TableCell>
                      <TableCell>{teacher.assignedClass}</TableCell>
                      <TableCell>{teacher.joinedDate}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteTeacher(teacher.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      );
    }

    if (currentPage === 'parents') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2>Manage Parents</h2>
              <p className="text-muted-foreground">View and manage all parents</p>
            </div>
          </div>

          <Card className="border-[#E5E5E5]">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Ward Classes</TableHead>
                    <TableHead>Joined Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {parents.map((parent) => (
                    <TableRow key={parent.id}>
                      <TableCell className="font-medium">{parent.name}</TableCell>
                      <TableCell>{parent.email}</TableCell>
                      <TableCell>{parent.wards.join(', ')}</TableCell>
                      <TableCell>{parent.joinedDate}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteParent(parent.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      );
    }

    if (currentPage === 'results') {
      return (
        <div className="space-y-6">
          <div>
            <h2>Results Overview</h2>
            <p className="text-muted-foreground">View all published results</p>
          </div>

          <Card className="border-[#E5E5E5]">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Class</TableHead>
                    <TableHead>Term</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead>Published Date</TableHead>
                    <TableHead>Published By</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Primary 3</TableCell>
                    <TableCell>First Term</TableCell>
                    <TableCell>28</TableCell>
                    <TableCell>2024-12-15</TableCell>
                    <TableCell>John Smith</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">KG1</TableCell>
                    <TableCell>First Term</TableCell>
                    <TableCell>20</TableCell>
                    <TableCell>2024-12-14</TableCell>
                    <TableCell>Sarah Johnson</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Primary 5</TableCell>
                    <TableCell>First Term</TableCell>
                    <TableCell>32</TableCell>
                    <TableCell>2024-12-13</TableCell>
                    <TableCell>Michael Brown</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      );
    }

    return null;
  };

  return (
    <DashboardLayout
      role="admin"
      userName={user.name}
      currentPage={currentPage}
      onNavigate={(page) => {
        if (page === 'settings') {
          onNavigate('settings');
        } else {
          setCurrentPage(page);
        }
      }}
      onLogout={onLogout}
    >
      {renderContent()}
    </DashboardLayout>
  );
}
