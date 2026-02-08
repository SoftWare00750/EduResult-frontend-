import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface TeacherSignupPageProps {
  onSignup: (data: any) => void;
  onBackToLogin: () => void;
}

const classes = ['KG1', 'KG2', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'];

export function TeacherSignupPage({ onSignup, onBackToLogin }: TeacherSignupPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    assignedClass: '',
    authCode: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password || !formData.assignedClass || !formData.authCode) {
      toast.error('Please fill in all fields');
      return;
    }

    if (formData.authCode.length !== 6) {
      toast.error('Auth code must be 6 digits');
      return;
    }

    // Mock validation - in real app, validate against backend
    if (formData.authCode !== '123456') {
      toast.error('Invalid teacher auth code');
      return;
    }

    toast.success('Account created successfully');
    onSignup(formData);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-[#E5E5E5] shadow-lg">
        <CardHeader className="space-y-1">
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-fit -ml-2 mb-2"
            onClick={onBackToLogin}
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Login
          </Button>
          <div className="w-16 h-16 bg-[#111111] rounded-xl flex items-center justify-center mx-auto">
            <span className="text-white text-xl font-bold">ER</span>
          </div>
          <CardTitle className="text-[#111111] text-center">Teacher Signup</CardTitle>
          <CardDescription className="text-center">Create your teacher account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border-[#E5E5E5]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="teacher@school.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border-[#E5E5E5]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="border-[#E5E5E5]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="class">Assigned Class</Label>
              <Select value={formData.assignedClass} onValueChange={(value) => setFormData({ ...formData, assignedClass: value })}>
                <SelectTrigger className="border-[#E5E5E5]">
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls} value={cls}>
                      {cls}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="authCode">Teacher Auth Code</Label>
              <Input
                id="authCode"
                placeholder="123456"
                maxLength={6}
                value={formData.authCode}
                onChange={(e) => setFormData({ ...formData, authCode: e.target.value.replace(/\D/g, '') })}
                className="border-[#E5E5E5] tracking-widest"
              />
              <p className="text-xs text-muted-foreground">Enter the 6-digit code provided by admin</p>
            </div>
            <Button type="submit" className="w-full bg-[#111111] hover:bg-[#2a2a2a] text-white">
              Create Account
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
