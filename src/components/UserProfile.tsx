'use client'
import { useAuthContext } from '@/context/AuthContext';
import { useState, useEffect } from 'react';
import { getDocument } from '@/firebase/firestore/getData';

interface UserProfile {
  displayName: string;
  bio: string;
  avatar: string;
  createdAt: string;
}

export default function UserProfile() {
  const { user } = useAuthContext() as { user: any };
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchProfile = async () => {
        const { result } = await getDocument('profiles', user.uid);
        if (result?.exists()) {
          setProfile(result.data() as UserProfile);
        }
        setLoading(false);
      };
      fetchProfile();
    }
  }, [user]);

  if (loading) return <div>Loading profile...</div>;

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">User Profile</h2>
      {profile ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Display Name</label>
            <p className="mt-1 text-sm text-gray-900">{profile.displayName}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Bio</label>
            <p className="mt-1 text-sm text-gray-900">{profile.bio}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Member Since</label>
            <p className="mt-1 text-sm text-gray-900">{new Date(profile.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      ) : (
        <p className="text-gray-500">No profile data found</p>
      )}
    </div>
  );
}
