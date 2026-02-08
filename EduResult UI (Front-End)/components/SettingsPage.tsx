import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, AlertTriangle, X } from 'lucide-react';
import { User } from '../App';
import { toast } from 'sonner';
import { Badge } from './ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';

interface SettingsPageProps {
  user: User;
  onBack: () => void;
  onLogout: () => void;
  onUpdateUser: (user: User) => void;
}

const classes = ['KG1', 'KG2', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'];

export function SettingsPage({ user, onBack, onLogout, onUpdateUser }: SettingsPageProps) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    assignedClass: user.assignedClass || '',
    wardClasses: user.wardClasses || [],
  });

  const [selectedClass, setSelectedClass] = useState('');

  const handleUpdateProfile = () => {
    if (!formData.name || !formData.email) {
      toast.error('Name and email are required');
      return;
    }

    onUpdateUser({
      ...user,
      name: formData.name,
      email: formData.email,
      assignedClass: formData.assignedClass,
      wardClasses: formData.wardClasses,
    });

    toast.success('Profile updated successfully');
  };

  const handleChangePassword = () => {
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (formData.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }

    toast.success('Password changed successfully');
    setFormData({
      ...formData,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const handleAddWardClass = () => {
    if (selectedClass && !formData.wardClasses.includes(selectedClass)) {
      setFormData({ ...formData, wardClasses: [...formData.wardClasses, selectedClass] });
      setSelectedClass('');
    }
  };

  const handleRemoveWardClass = (cls: string) => {
    setFormData({ ...formData, wardClasses: formData.wardClasses.filter(c => c !== cls) });
  };

  const handleDeleteAccount = () => {
    toast.success('Account deleted successfully');
    onLogout();
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="hover:bg-[#E5E5E5]"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1>Settings</h1>
            <p className="text-muted-foreground">Manage your account settings</p>
          </div>
        </div>

        {/* Profile Information */}
        <Card className="border-[#E5E5E5]">
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Update your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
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
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border-[#E5E5E5]"
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <div className="px-4 py-2 bg-[#FAFAFA] border border-[#E5E5E5] rounded-md">
                <span className="capitalize font-medium">{user.role}</span>
              </div>
            </div>
            <Button onClick={handleUpdateProfile} className="bg-[#111111] hover:bg-[#2a2a2a]">
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Role-specific settings */}
        {user.role === 'teacher' && (
          <Card className="border-[#E5E5E5]">
            <CardHeader>
              <CardTitle>Class Assignment</CardTitle>
              <CardDescription>Your assigned class</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="class">Assigned Class</Label>
                <Select
                  value={formData.assignedClass}
                  onValueChange={(value) => setFormData({ ...formData, assignedClass: value })}
                >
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
              <Button onClick={handleUpdateProfile} className="bg-[#111111] hover:bg-[#2a2a2a]">
                Update Class
              </Button>
            </CardContent>
          </Card>
        )}

        {user.role === 'parent' && (
          <Card className="border-[#E5E5E5]">
            <CardHeader>
              <CardTitle>Ward Classes</CardTitle>
              <CardDescription>Manage your children's classes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                  <Button
                    type="button"
                    onClick={handleAddWardClass}
                    className="bg-[#111111] hover:bg-[#2a2a2a]"
                  >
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
                          onClick={() => handleRemoveWardClass(cls)}
                          className="ml-2 hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <Button onClick={handleUpdateProfile} className="bg-[#111111] hover:bg-[#2a2a2a]">
                Save Ward Classes
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Change Password */}
        <Card className="border-[#E5E5E5]">
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>Update your password</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                type="password"
                value={formData.currentPassword}
                onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                className="border-[#E5E5E5]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                type="password"
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                className="border-[#E5E5E5]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="border-[#E5E5E5]"
              />
            </div>
            <Button onClick={handleChangePassword} className="bg-[#111111] hover:bg-[#2a2a2a]">
              Change Password
            </Button>
          </CardContent>
        </Card>

        {/* Delete Account */}
        <Card className="border-red-200 bg-red-50/50">
          <CardHeader>
            <CardTitle className="text-red-700 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Danger Zone
            </CardTitle>
            <CardDescription>Permanently delete your account</CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="bg-red-600 hover:bg-red-700">
                  Delete Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your account and remove
                    all associated data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDeleteAccount}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Delete Account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
