import { useState } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { GraduationCap, Eye, Download, Printer, Share2 } from 'lucide-react';
import { User } from '../App';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { toast } from 'sonner';

interface ParentDashboardProps {
  user: User;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

interface Ward {
  id: string;
  name: string;
  class: string;
  rollNumber: string;
  hasResult: boolean;
}

interface ResultData {
  studentName: string;
  class: string;
  term: string;
  session: string;
  subjects: {
    name: string;
    score: number;
    grade: string;
  }[];
  total: number;
  average: number;
  grade: string;
  position: number;
  totalStudents: number;
}

export function ParentDashboard({ user, onNavigate, onLogout }: ParentDashboardProps) {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedWard, setSelectedWard] = useState<Ward | null>(null);
  const [viewResultOpen, setViewResultOpen] = useState(false);

  const wards: Ward[] = [
    { id: '1', name: 'Emma Wilson', class: 'KG1', rollNumber: 'KG1-015', hasResult: true },
    { id: '2', name: 'Oliver Wilson', class: 'Primary 2', rollNumber: 'P2-023', hasResult: true },
  ];

  const mockResult: ResultData = {
    studentName: 'Emma Wilson',
    class: 'KG1',
    term: 'First Term',
    session: '2024/2025',
    subjects: [
      { name: 'Mathematics', score: 92, grade: 'A+' },
      { name: 'English Language', score: 88, grade: 'A' },
      { name: 'Science', score: 95, grade: 'A+' },
      { name: 'Social Studies', score: 90, grade: 'A+' },
    ],
    total: 365,
    average: 91.25,
    grade: 'A+',
    position: 1,
    totalStudents: 20,
  };

  const handleViewResult = (ward: Ward) => {
    if (!ward.hasResult) {
      toast.error('No result available for this student yet');
      return;
    }
    setSelectedWard(ward);
    setViewResultOpen(true);
  };

  const handleDownloadPDF = () => {
    toast.success('Downloading result as PDF...');
  };

  const handlePrint = () => {
    toast.success('Opening print dialog...');
  };

  const handleShare = () => {
    toast.success('Result link copied to clipboard');
  };

  const renderContent = () => {
    if (currentPage === 'dashboard') {
      return (
        <div className="space-y-6">
          <div>
            <h2>My Wards</h2>
            <p className="text-muted-foreground">View your children's results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wards.map((ward) => (
              <Card key={ward.id} className="border-[#E5E5E5] hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 bg-[#111111] rounded-full flex items-center justify-center text-white mb-3">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                    {ward.hasResult && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                        Result Available
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-[#111111]">{ward.name}</CardTitle>
                  <CardDescription>
                    <div className="space-y-1 mt-2">
                      <p><span className="font-medium">Class:</span> {ward.class}</p>
                      <p><span className="font-medium">Roll No:</span> {ward.rollNumber}</p>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => handleViewResult(ward)}
                    className="w-full bg-[#111111] hover:bg-[#2a2a2a]"
                    disabled={!ward.hasResult}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Result
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Dialog open={viewResultOpen} onOpenChange={setViewResultOpen}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Student Result</DialogTitle>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Header */}
                <div className="text-center border-b border-[#E5E5E5] pb-6">
                  <div className="w-16 h-16 bg-[#111111] rounded-xl flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-xl font-bold">ER</span>
                  </div>
                  <h3 className="text-[#111111] mb-1">EduResult School</h3>
                  <p className="text-sm text-muted-foreground">Academic Result Sheet</p>
                </div>

                {/* Student Info */}
                <div className="grid grid-cols-2 gap-4 bg-[#FAFAFA] p-4 rounded-lg border border-[#E5E5E5]">
                  <div>
                    <p className="text-sm text-muted-foreground">Student Name</p>
                    <p className="font-medium text-[#111111]">{mockResult.studentName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Class</p>
                    <p className="font-medium text-[#111111]">{mockResult.class}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Term</p>
                    <p className="font-medium text-[#111111]">{mockResult.term}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Session</p>
                    <p className="font-medium text-[#111111]">{mockResult.session}</p>
                  </div>
                </div>

                {/* Scores Table */}
                <div className="border border-[#E5E5E5] rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead className="text-center">Score</TableHead>
                        <TableHead className="text-center">Grade</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockResult.subjects.map((subject, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{subject.name}</TableCell>
                          <TableCell className="text-center">{subject.score}</TableCell>
                          <TableCell className="text-center">
                            <span className={`px-2 py-1 rounded text-white ${
                              subject.grade === 'A+' || subject.grade === 'A' ? 'bg-green-600' :
                              subject.grade === 'B' ? 'bg-blue-600' :
                              subject.grade === 'C' ? 'bg-yellow-600' :
                              'bg-red-600'
                            }`}>
                              {subject.grade}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card className="border-[#E5E5E5]">
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Total Score</p>
                      <p className="text-2xl font-bold text-[#111111]">{mockResult.total}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-[#E5E5E5]">
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Average</p>
                      <p className="text-2xl font-bold text-[#111111]">{mockResult.average}%</p>
                    </CardContent>
                  </Card>
                  <Card className="border-[#E5E5E5]">
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Grade</p>
                      <p className="text-2xl font-bold text-green-600">{mockResult.grade}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-[#E5E5E5]">
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Position</p>
                      <p className="text-2xl font-bold text-[#111111]">
                        {mockResult.position}/{mockResult.totalStudents}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button onClick={handleDownloadPDF} className="flex-1 bg-[#111111] hover:bg-[#2a2a2a]">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button onClick={handlePrint} variant="outline" className="flex-1 border-[#E5E5E5]">
                    <Printer className="w-4 h-4 mr-2" />
                    Print
                  </Button>
                  <Button onClick={handleShare} variant="outline" className="flex-1 border-[#E5E5E5]">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      );
    }

    return null;
  };

  return (
    <DashboardLayout
      role="parent"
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
