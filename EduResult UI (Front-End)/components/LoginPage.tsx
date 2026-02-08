import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
  onTeacherSignup: () => void;
  onParentSignup: () => void;
}

export function LoginPage({ onLogin, onTeacherSignup, onParentSignup }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    toast.success('Login successful');
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-[#E5E5E5] shadow-lg">
        <CardHeader className="space-y-1 text-center">
          <div className="w-16 h-16 bg-[#111111] rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl font-bold">ER</span>
          </div>
          <CardTitle className="text-[#111111]">Welcome to EduResult</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@school.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-[#E5E5E5]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-[#E5E5E5]"
              />
            </div>
            <Button type="submit" className="w-full bg-[#111111] hover:bg-[#2a2a2a] text-white">
              Login
            </Button>
          </form>
          
          <div className="mt-6 pt-6 border-t border-[#E5E5E5] space-y-2 text-center">
            <p className="text-sm text-muted-foreground">Don't have an account?</p>
            <div className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full border-[#E5E5E5]"
                onClick={onTeacherSignup}
              >
                Sign up as Teacher
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-[#E5E5E5]"
                onClick={onParentSignup}
              >
                Sign up as Parent
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
