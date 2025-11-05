import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';
import { User, Mail, Calendar, MapPin, Clock } from 'lucide-react';

interface UserProfile {
  name: string;
  email: string;
  birth_date: string;
  birth_time: string;
  birth_location: string;
  sun_sign?: string;
  moon_sign?: string;
  rising_sign?: string;
}

export default function ProfileEditor() {
  const { user, updateProfile, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    if (!user) return;

    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    const { data: userData } = await supabase
      .from('users')
      .select('*')
      .eq('auth_user_id', user.id)
      .single();

    if (profileData && userData) {
      setProfile({
        name: profileData.name || '',
        email: profileData.email || '',
        birth_date: userData.birth_date || '',
        birth_time: userData.birth_time || '',
        birth_location: userData.birth_location || '',
        sun_sign: userData.sun_sign,
        moon_sign: userData.moon_sign,
        rising_sign: userData.rising_sign,
      });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !user) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    const { error: profileError } = await updateProfile({
      name: profile.name,
    });

    const { error: userError } = await supabase
      .from('users')
      .update({
        name: profile.name,
        birth_date: profile.birth_date,
        birth_time: profile.birth_time,
        birth_location: profile.birth_location,
        updated_at: new Date().toISOString(),
      })
      .eq('auth_user_id', user.id);

    if (profileError || userError) {
      setError(profileError?.message || userError?.message || 'Failed to update profile');
    } else {
      setSuccess('Profile updated successfully!');
    }

    setLoading(false);
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto space-y-6 py-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Profile Settings</CardTitle>
                <CardDescription>Manage your account and birth information</CardDescription>
              </div>
              <Avatar className="h-16 w-16">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} />
                <AvatarFallback>{profile.name.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {success && (
                <Alert>
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <Input id="email" value={profile.email} disabled className="bg-muted" />
                  </div>
                  <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Birth Information</h3>

                <div className="space-y-2">
                  <Label htmlFor="birth_date" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Birth Date
                  </Label>
                  <Input
                    id="birth_date"
                    type="date"
                    value={profile.birth_date}
                    onChange={(e) => setProfile({ ...profile, birth_date: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birth_time" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Birth Time
                  </Label>
                  <Input
                    id="birth_time"
                    type="time"
                    value={profile.birth_time}
                    onChange={(e) => setProfile({ ...profile, birth_time: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birth_location" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Birth Location
                  </Label>
                  <Input
                    id="birth_location"
                    value={profile.birth_location}
                    onChange={(e) => setProfile({ ...profile, birth_location: e.target.value })}
                    placeholder="City, Country"
                    required
                  />
                </div>

                {(profile.sun_sign || profile.moon_sign || profile.rising_sign) && (
                  <div className="bg-muted p-4 rounded-lg space-y-2">
                    <h4 className="font-medium">Your Signs</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      {profile.sun_sign && (
                        <div>
                          <p className="text-muted-foreground">Sun</p>
                          <p className="font-medium">{profile.sun_sign}</p>
                        </div>
                      )}
                      {profile.moon_sign && (
                        <div>
                          <p className="text-muted-foreground">Moon</p>
                          <p className="font-medium">{profile.moon_sign}</p>
                        </div>
                      )}
                      {profile.rising_sign && (
                        <div>
                          <p className="text-muted-foreground">Rising</p>
                          <p className="font-medium">{profile.rising_sign}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button type="button" variant="outline" onClick={() => signOut()}>
                  Sign Out
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
