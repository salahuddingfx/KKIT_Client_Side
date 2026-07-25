"use client";

import { useState, useEffect, useRef } from "react";
import { Camera, Save, User, Mail, Phone, MapPin, Globe, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { FadeIn } from "@/components/animations/FadeIn";
import { getInitials } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { authApi, userApi, uploadApi } from "@/services/api";
import { toast } from "sonner";
import { setUser } from "@/redux/slices/authSlice";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const { user: authUser } = useAppSelector((state) => state.auth);
  
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    location: "",
    designation: "",
    github: "",
    linkedin: "",
    facebook: "",
  });

  useEffect(() => {
    authApi.getMe()
      .then((res) => {
        if (res.success) {
          const u = res.data as any;
          setUserProfile(u);
          setForm({
            name: u.name || "",
            email: u.email || "",
            phone: u.phone || "",
            bio: u.bio || "",
            location: u.address?.city || "",
            designation: u.designation || "",
            github: u.socialLinks?.github || "",
            linkedin: u.socialLinks?.linkedin || "",
            facebook: u.socialLinks?.facebook || "",
          });
        }
      })
      .catch((err) => {
        console.error("Failed to load profile:", err);
        toast.error(err.message || "Failed to load profile data.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfile?._id) return;
    setSaving(true);
    try {
      const updateData = {
        name: form.name,
        phone: form.phone,
        bio: form.bio,
        designation: form.designation,
        address: {
          city: form.location,
        },
        socialLinks: {
          github: form.github,
          linkedin: form.linkedin,
          facebook: form.facebook,
        }
      };
      const res = await userApi.update(userProfile._id, updateData);
      if (res.success) {
        toast.success("Profile updated successfully!");
        if (authUser) {
          dispatch(setUser({ ...authUser, name: form.name }));
        }
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !userProfile?._id) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB.");
      return;
    }
    setUploadingAvatar(true);
    try {
      const uploadRes = await uploadApi.single(file);
      if (uploadRes.success && uploadRes.data) {
        const res = await userApi.update(userProfile._id, {
          avatar: { url: uploadRes.data.url, publicId: uploadRes.data.publicId },
        } as any);
        if (res.success) {
          const newAvatar = { url: uploadRes.data.url, publicId: uploadRes.data.publicId };
          setUserProfile((prev: any) => prev ? { ...prev, avatar: newAvatar } : prev);
          if (authUser) {
            dispatch(setUser({ ...authUser, avatar: uploadRes.data.url }));
          }
          toast.success("Profile picture updated!");
        }
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to upload image.");
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const user = userProfile;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground text-sm">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl text-left">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your personal information.</p>
      </div>

      {/* Avatar */}
      <FadeIn>
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              <div className="relative">
                <div className="h-16 w-16 sm:h-24 sm:w-24 rounded-full bg-muted overflow-hidden ring-4 ring-accent/20">
                  {user.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={typeof user.avatar === "string" ? user.avatar : user.avatar.url}
                      alt={user.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center bg-accent/10">
                      <span className="text-2xl font-bold text-accent">{getInitials(user.name)}</span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingAvatar}
                  className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-accent flex items-center justify-center text-white hover:bg-accent/90 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {uploadingAvatar ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-lg font-bold text-foreground">{user.name}</h2>
                <p className="text-sm text-muted-foreground font-semibold">{user.email}</p>
                <p className="text-xs text-muted-foreground mt-1 font-semibold">
                  Member since {new Date(user.createdAt || user.joinedAt).toLocaleDateString("en-US", { year: "numeric", month: "long" })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeIn>

      {/* Personal Info */}
      <FadeIn delay={0.1}>
        <Card>
          <form onSubmit={handleSave}>
            <CardContent className="p-6 space-y-5">
              <h3 className="text-base font-bold text-foreground">Personal Information</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">
                    <User className="h-3.5 w-3.5" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </label>
                  <input
                    type="email"
                    disabled
                    value={form.email}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-muted/40 text-sm outline-none text-muted-foreground cursor-not-allowed font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" />
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Optional"
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all placeholder:text-muted-foreground font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    Location
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="Optional"
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all placeholder:text-muted-foreground font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">
                  <Globe className="h-3.5 w-3.5" />
                  Designation
                </label>
                <input
                  type="text"
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  placeholder="e.g. Frontend Developer"
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all placeholder:text-muted-foreground font-semibold"
                />
              </div>

              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground pt-2">Social Links</h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">
                    <GithubIcon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    GitHub
                  </label>
                  <input
                    type="url"
                    value={form.github}
                    onChange={(e) => setForm({ ...form, github: e.target.value })}
                    placeholder="https://github.com/username"
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all placeholder:text-muted-foreground font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">
                    <LinkedinIcon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    LinkedIn
                  </label>
                  <input
                    type="url"
                    value={form.linkedin}
                    onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all placeholder:text-muted-foreground font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">
                    <FacebookIcon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    Facebook
                  </label>
                  <input
                    type="url"
                    value={form.facebook}
                    onChange={(e) => setForm({ ...form, facebook: e.target.value })}
                    placeholder="https://facebook.com/username"
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all placeholder:text-muted-foreground font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase text-muted-foreground">Bio</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={4}
                  maxLength={500}
                  placeholder="Tell us about yourself..."
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all resize-none placeholder:text-muted-foreground font-semibold"
                />
                <p className="text-[10px] text-muted-foreground text-right font-bold">{form.bio.length}/500</p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-accent text-white text-xs font-bold hover:bg-accent/90 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Save Changes
                </button>
              </div>
            </CardContent>
          </form>
        </Card>
      </FadeIn>
    </div>
  );
}
