import { useState } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { GraduationCap, Plus, FileText, Download, Trash2 } from 'lucide-react';
import { User } from '../App';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';

interface TeacherDashboardProps {
  user: User;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  dateAdded: string;
}

interface Result {
  studentId: string;
  mathematics: number;
  english: number;
  science: number;
  social: number;
  total: number;
  average: number;
  grade: string;
  position: number;
}

export function TeacherDashboard({ user, onNavigate, onLogout }: TeacherDashboardProps) {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedTerm, setSelectedTerm] = useState('first');
  const [addStudentOpen, setAddStudentOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', rollNumber: '' });

  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'Alice Johnson', rollNumber: 'P3-001', dateAdded: '2024-01-15' },
    { id: '2', name: 'Bob Smith', rollNumber: 'P3-002', dateAdded: '2024-01-15' },
    { id: '3', name: 'Charlie Brown', rollNumber: 'P3-003', dateAdded: '2024-01-16' },
    { id: '4', name: 'Diana Wilson', rollNumber: 'P3-004', dateAdded: '2024-01-16' },
    { id: '5', name: 'Edward Davis', rollNumber: 'P3-005', dateAdded: '2024-01-17' },
  ]);

  const [results, setResults] = useState<Record<string, Result>>({
    '1': { studentId: '1', mathematics: 85, english: 78, science: 92, social: 88, total: 343, average: 85.75, grade: 'A', position: 2 },
    '2': { studentId: '2', mathematics: 92, english: 88, science: 95, social: 90, total: 365, average: 91.25, grade: 'A+', position: 1 },
    '3': { studentId: '3', mathematics: 70, english: 75, science: 68, social: 72, total: 285, average: 71.25, grade: 'B', position: 4 },
    '4': { studentId: '4', mathematics: 88, english: 85, science: 87, social: 86, total: 346, average: 86.5, grade: 'A', position: 3 },
    '5': { studentId: '5', mathematics: 65, english: 68, science: 70, social: 67, total: 270, average: 67.5, grade: 'C', position: 5 },
  });

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.rollNumber) {
      toast.error('Please fill in all fields');
      return;
    }

    const student: Student = {
      id: Date.now().toString(),
      name: newStudent.name,
      rollNumber: newStudent.rollNumber,
      dateAdded: new Date().toISOString().split('T')[0],
    };

    setStudents([...students, student]);
    setNewStudent({ name: '', rollNumber: '' });
    setAddStudentOpen(false);
    toast.success('Student added successfully');
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
    toast.success('Student removed successfully');
  };

  const handleScoreChange = (studentId: string, subject: keyof Omit<Result, 'studentId' | 'total' | 'average' | 'grade' | 'position'>, value: string) => {
    const score = parseInt(value) || 0;
    const currentResult = results[studentId] || {
      studentId,
      mathematics: 0,
      english: 0,
      science: 0,
      social: 0,
      total: 0,
      average: 0,
      grade: 'F',
      position: 0,
    };

    const updatedResult = { ...currentResult, [subject]: score };
    updatedResult.total = updatedResult.mathematics + updatedResult.english + updatedResult.science + updatedResult.social;
    updatedResult.average = updatedResult.total / 4;
    
    // Calculate grade
    if (updatedResult.average >= 90) updatedResult.grade = 'A+';
    else if (updatedResult.average >= 80) updatedResult.grade = 'A';
    else if (updatedResult.average >= 70) updatedResult.grade = 'B';
    else if (updatedResult.average >= 60) updatedResult.grade = 'C';
    else if (updatedResult.average >= 50) updatedResult.grade = 'D';
    else updatedResult.grade = 'F';

    setResults({ ...results, [studentId]: updatedResult });
  };

  const handlePublishResults = () => {
    toast.success('Results published successfully');
  };

  const handleGeneratePDF = (studentId: string) => {
    toast.success('PDF generated successfully');
  };

  const renderContent = () => {
    if (currentPage === 'dashboard') {
      return (
        <div className="space-y-6">
          <div>
            <h2>My Class</h2>
            <p className="text-muted-foreground">Manage your class: {user.assignedClass}</p>
          </div>

          <Card className="border-[#E5E5E5]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Class Overview</CardTitle>
                  <CardDescription>Total Students: {students.length}</CardDescription>
                </div>
                <GraduationCap className="w-10 h-10 text-[#111111]" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-[#FAFAFA] p-6 rounded-lg border border-[#E5E5E5]">
                <p className="text-2xl font-bold text-[#111111]">{user.assignedClass}</p>
                <p className="text-sm text-muted-foreground">Assigned Class</p>
              </div>
            </CardContent>
          </Card>

          <Tabs value={selectedTerm} onValueChange={setSelectedTerm}>
            <TabsList className="grid w-full grid-cols-3 bg-[#E5E5E5]">
              <TabsTrigger value="first">First Term</TabsTrigger>
              <TabsTrigger value="second">Second Term</TabsTrigger>
              <TabsTrigger value="third">Third Term</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTerm} className="mt-6">
              <Card className="border-[#E5E5E5]">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Student List</CardTitle>
                      <CardDescription>Manage students in {user.assignedClass}</CardDescription>
                    </div>
                    <Dialog open={addStudentOpen} onOpenChange={setAddStudentOpen}>
                      <DialogTrigger asChild>
                        <Button className="bg-[#111111] hover:bg-[#2a2a2a]">
                          <Plus className="w-4 h-4 mr-2" />
                          Add Student
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add New Student</DialogTitle>
                          <DialogDescription>Enter student details to add to your class</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 pt-4">
                          <div className="space-y-2">
                            <Label htmlFor="studentName">Full Name</Label>
                            <Input
                              id="studentName"
                              placeholder="John Doe"
                              value={newStudent.name}
                              onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="rollNumber">Roll Number</Label>
                            <Input
                              id="rollNumber"
                              placeholder="P3-006"
                              value={newStudent.rollNumber}
                              onChange={(e) => setNewStudent({ ...newStudent, rollNumber: e.target.value })}
                            />
                          </div>
                          <Button onClick={handleAddStudent} className="w-full bg-[#111111] hover:bg-[#2a2a2a]">
                            Add Student
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Roll No.</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Date Added</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.rollNumber}</TableCell>
                          <TableCell>{student.name}</TableCell>
                          <TableCell>{student.dateAdded}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteStudent(student.id)}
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
            </TabsContent>
          </Tabs>
        </div>
      );
    }

    if (currentPage === 'input-results') {
      return (
        <div className="space-y-6">
          <div>
            <h2>Input Results</h2>
            <p className="text-muted-foreground">Enter student scores for {user.assignedClass}</p>
          </div>

          <Tabs value={selectedTerm} onValueChange={setSelectedTerm}>
            <TabsList className="grid w-full grid-cols-3 bg-[#E5E5E5]">
              <TabsTrigger value="first">First Term</TabsTrigger>
              <TabsTrigger value="second">Second Term</TabsTrigger>
              <TabsTrigger value="third">Third Term</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTerm} className="mt-6">
              <Card className="border-[#E5E5E5]">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Result Input</CardTitle>
                      <CardDescription>Enter scores for each subject (0-100)</CardDescription>
                    </div>
                    <Button onClick={handlePublishResults} className="bg-[#111111] hover:bg-[#2a2a2a]">
                      <FileText className="w-4 h-4 mr-2" />
                      Publish Results
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-48">Student Name</TableHead>
                          <TableHead className="w-24">Math</TableHead>
                          <TableHead className="w-24">English</TableHead>
                          <TableHead className="w-24">Science</TableHead>
                          <TableHead className="w-24">Social</TableHead>
                          <TableHead className="w-24">Total</TableHead>
                          <TableHead className="w-24">Average</TableHead>
                          <TableHead className="w-20">Grade</TableHead>
                          <TableHead className="w-20">Pos.</TableHead>
                          <TableHead className="text-right w-24">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {students.map((student) => {
                          const result = results[student.id];
                          return (
                            <TableRow key={student.id}>
                              <TableCell className="font-medium">{student.name}</TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={result?.mathematics || ''}
                                  onChange={(e) => handleScoreChange(student.id, 'mathematics', e.target.value)}
                                  className="w-20 border-[#E5E5E5]"
                                />
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={result?.english || ''}
                                  onChange={(e) => handleScoreChange(student.id, 'english', e.target.value)}
                                  className="w-20 border-[#E5E5E5]"
                                />
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={result?.science || ''}
                                  onChange={(e) => handleScoreChange(student.id, 'science', e.target.value)}
                                  className="w-20 border-[#E5E5E5]"
                                />
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={result?.social || ''}
                                  onChange={(e) => handleScoreChange(student.id, 'social', e.target.value)}
                                  className="w-20 border-[#E5E5E5]"
                                />
                              </TableCell>
                              <TableCell className="font-bold">{result?.total || 0}</TableCell>
                              <TableCell>{result?.average.toFixed(2) || '0.00'}</TableCell>
                              <TableCell>
                                <span className={`px-2 py-1 rounded text-white ${
                                  result?.grade === 'A+' || result?.grade === 'A' ? 'bg-green-600' :
                                  result?.grade === 'B' ? 'bg-blue-600' :
                                  result?.grade === 'C' ? 'bg-yellow-600' :
                                  'bg-red-600'
                                }`}>
                                  {result?.grade || 'F'}
                                </span>
                              </TableCell>
                              <TableCell>{result?.position || '-'}</TableCell>
                              <TableCell className="text-right">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleGeneratePDF(student.id)}
                                  className="hover:bg-[#E5E5E5]"
                                >
                                  <Download className="w-4 h-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      );
    }

    return null;
  };

  return (
    <DashboardLayout
      role="teacher"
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
