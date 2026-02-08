import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, X } from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';

interface ParentSignupPageProps {
  onSignup: (data: any) => void;
  onBackToLogin: () => void;
}

const classes = ['KG1', 'KG2', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'];

export function ParentSignupPage({ onSignup, onBackToLogin }: ParentSignupPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    wardClasses: [] as string[],
    authCode: '',
  });
  const [selectedClass, setSelectedClass] = useState('');

  const handleAddClass = () => {
    if (selectedClass && !formData.wardClasses.includes(selectedClass)) {
      setFormData({ ...formData, wardClasses: [...formData.wardClasses, selectedClass] });
      setSelectedClass('');
    }
  };

  const handleRemoveClass = (cls: string) => {
    setFormData({ ...formData, wardClasses: formData.wardClasses.filter(c => c !== cls) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password || formData.wardClasses.length === 0 || !formData.authCode) {
      toast.error('Please fill in all fields and select at least one ward class');
      return;
    }

    if (formData.authCode.length !== 6) {
      toast.error('Auth code must be 6 digits');
      return;
    }

    // Mock validation
    if (formData.authCode !== '654321') {
      toast.error('Invalid parent auth code');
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
          <CardTitle className="text-[#111111] text-center">Parent Signup</CardTitle>
          <CardDescription className="text-center">Create your parent account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Mary Johnson"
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
                placeholder="parent@email.com"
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
              <Label>Ward Classes</Label>
              <div className="flex gap-2">
                <Select value={selectedClass} onValueChange={setSelectedClass}>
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
                <Button type="button" onClick={handleAddClass} className="bg-[#111111] hover:bg-[#2a2a2a]">
                  Add
                </Button>
              </div>
              {formData.wardClasses.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.wardClasses.map((cls) => (
                    <Badge key={cls} variant="secondary" className="bg-[#E5E5E5] text-[#111111]">
                      {cls}
                      <button
                        type="button"
                        onClick={() => handleRemoveClass(cls)}
                        className="ml-2 hover:text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="authCode">Parent Auth Code</Label>
              <Input
                id="authCode"
                placeholder="654321"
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
