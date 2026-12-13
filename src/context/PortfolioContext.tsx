import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  onSnapshot,
  getDocs,
  getDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  db,
  auth,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  Project,
  SkillCategory,
  TimelineItem,
  CertificationItem,
  PORTRAIT_ASSET,
  AVATAR_ASSET,
  PORTRAIT_OPTIONS,
  PROJECTS as INITIAL_PROJECTS,
  SKILL_CATEGORIES as INITIAL_SKILLS,
  TIMELINE as INITIAL_TIMELINE,
  CERTIFICATIONS as INITIAL_CERTIFICATIONS,
  PROFILE_DATA as INITIAL_PROFILE,
} from '../data/portfolioData';

export interface PortraitPresetItem {
  id: string;
  name: string;
  badge: string;
  path: string;
  description: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface SiteSettings {
  defaultTheme: 'light' | 'dark';
  marqueeItems: string[];
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  resumeStatus: 'Active' | 'Updated' | 'Draft';
  lastUpdated: string;
}

export interface ProfileData {
  name: string;
  role: string;
  eyebrow: string;
  headline: string;
  bio: string;
  location: string;
  availability: string;
  timeframe: string;
  email: string;
  github: string;
  linkedin: string;
  youtube: string;
  college: string;
  degree: string;
  graduationYear: string;
  portrait?: string;
  avatar?: string;
}

interface PortfolioContextType {
  projects: Project[];
  skills: SkillCategory[];
  timeline: TimelineItem[];
  certifications: CertificationItem[];
  profile: ProfileData;
  settings: SiteSettings;
  messages: ContactMessage[];
  portfolioViews: number;
  currentUser: User | null;
  isAdminAuthenticated: boolean;
  loginAdmin: (passcode: string) => { success: boolean; error?: string };
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  // Projects
  addProject: (project: Omit<Project, 'id' | 'number'>) => Promise<void>;
  updateProject: (id: string, updated: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  reorderProjects: (startIndex: number, endIndex: number) => Promise<void>;
  // Skills
  addSkill: (categoryName: string, skill: { name: string; tooltip: string }) => Promise<void>;
  updateSkill: (categoryName: string, skillName: string, updated: { name: string; tooltip: string }) => Promise<void>;
  deleteSkill: (categoryName: string, skillName: string) => Promise<void>;
  // Timeline
  addTimelineItem: (item: TimelineItem) => Promise<void>;
  updateTimelineItem: (index: number, updated: TimelineItem) => Promise<void>;
  deleteTimelineItem: (index: number) => Promise<void>;
  // Certifications
  addCertification: (cert: Omit<CertificationItem, 'number'>) => Promise<void>;
  updateCertification: (number: string, updated: Partial<CertificationItem>) => Promise<void>;
  deleteCertification: (number: string) => Promise<void>;
  // Messages
  addMessage: (msg: { name: string; email: string; message: string }) => Promise<void>;
  markMessageRead: (id: string, read?: boolean) => Promise<void>;
  deleteMessage: (id: string) => Promise<void>;
  // Profile & Settings
  updateProfile: (updated: Partial<ProfileData>) => Promise<void>;
  updateSettings: (updated: Partial<SiteSettings>) => Promise<void>;
  resetToDefaults: () => Promise<void>;
  // Portrait Presets
  portraitPresets: PortraitPresetItem[];
  addPortraitPreset: (preset: PortraitPresetItem) => Promise<void>;
  deletePortraitPreset: (id: string) => Promise<void>;
  resetPortraitPresets: () => Promise<void>;
}

const DEFAULT_SETTINGS: SiteSettings = {
  defaultTheme: 'dark',
  marqueeItems: [
    'WEB DEVELOPMENT',
    'SAP ABAP',
    'S/4HANA',
    'REACT',
    'FULL STACK',
    'UI / UX',
    'DIGITAL PRODUCTS',
    'ABAP CLOUD',
    'RAP MODEL',
    'CLEAN CORE',
  ],
  seoTitle: 'Abhay Sonone — Web Developer & SAP ABAP Developer',
  seoDescription:
    'Portfolio of Abhay Sonone — Web Developer and SAP ABAP / S/4HANA developer building modern digital products and enterprise applications.',
  ogImage: '/assets/images/og_social_preview_1791012895485.jpg',
  resumeStatus: 'Active',
  lastUpdated: '2026-10-06',
};

// Clean initial state without mock or sample messages
const INITIAL_MESSAGES: ContactMessage[] = [];

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  // State variables in memory (hydrated and synchronized with Firestore)
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [skills, setSkills] = useState<SkillCategory[]>(INITIAL_SKILLS);
  const [timeline, setTimeline] = useState<TimelineItem[]>(INITIAL_TIMELINE);
  const [certifications, setCertifications] = useState<CertificationItem[]>(INITIAL_CERTIFICATIONS);
  const [profile, setProfile] = useState<ProfileData>(INITIAL_PROFILE);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [messages, setMessages] = useState<ContactMessage[]>(INITIAL_MESSAGES);
  const [portraitPresets, setPortraitPresets] = useState<PortraitPresetItem[]>(PORTRAIT_OPTIONS);
  const [portfolioViews, setPortfolioViews] = useState<number>(1248);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Administrative access is strictly restricted to verified owner account sononeabhay6@gmail.com
  const isAdminAuthenticated = Boolean(
    currentUser &&
      currentUser.email?.toLowerCase() === 'sononeabhay6@gmail.com' &&
      !currentUser.isAnonymous
  );

  // 1. Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // 2. Initialize Firestore Collections & Document Listeners (Read-only real-time sync)
  useEffect(() => {
    // A. Profile Listener
    const profileDocRef = doc(db, 'portfolio', 'profile');
    const unsubProfile = onSnapshot(
      profileDocRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setProfile(snapshot.data() as ProfileData);
        } else {
          setProfile(INITIAL_PROFILE);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'portfolio/profile');
      }
    );

    // B. Settings Listener
    const settingsDocRef = doc(db, 'portfolio', 'settings');
    const unsubSettings = onSnapshot(
      settingsDocRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setSettings(snapshot.data() as SiteSettings);
        } else {
          setSettings(DEFAULT_SETTINGS);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'portfolio/settings');
      }
    );

    // C. Analytics Listener
    const analyticsDocRef = doc(db, 'portfolio', 'analytics');
    const unsubAnalytics = onSnapshot(
      analyticsDocRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          if (typeof data.views === 'number') {
            setPortfolioViews(data.views);
          }
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'portfolio/analytics');
      }
    );

    // D. Projects Collection Listener
    const projectsColRef = collection(db, 'projects');
    const unsubProjects = onSnapshot(
      projectsColRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const fetchedProjects = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
          fetchedProjects.sort((a, b) => (a.number || '0').localeCompare(b.number || '0'));
          setProjects(fetchedProjects);
        } else {
          setProjects(INITIAL_PROJECTS);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'projects');
      }
    );

    // E. Skills Collection Listener
    const skillsColRef = collection(db, 'skills');
    const unsubSkills = onSnapshot(
      skillsColRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const fetchedSkills = snapshot.docs.map((d) => d.data() as SkillCategory);
          setSkills(fetchedSkills);
        } else {
          setSkills(INITIAL_SKILLS);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'skills');
      }
    );

    // F. Timeline Collection Listener
    const timelineColRef = collection(db, 'timeline');
    const unsubTimeline = onSnapshot(
      timelineColRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const fetchedTimeline = snapshot.docs.map((d) => d.data() as TimelineItem);
          setTimeline(fetchedTimeline);
        } else {
          setTimeline(INITIAL_TIMELINE);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'timeline');
      }
    );

    // G. Certifications Collection Listener
    const certsColRef = collection(db, 'certifications');
    const unsubCerts = onSnapshot(
      certsColRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const fetchedCerts = snapshot.docs.map((d) => d.data() as CertificationItem);
          fetchedCerts.sort((a, b) => (a.number || '0').localeCompare(b.number || '0'));
          setCertifications(fetchedCerts);
        } else {
          setCertifications(INITIAL_CERTIFICATIONS);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'certifications');
      }
    );

    // H. Portrait Presets Collection Listener
    const presetsColRef = collection(db, 'portraitPresets');
    const unsubPresets = onSnapshot(
      presetsColRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const fetchedPresets = snapshot.docs.map((d) => d.data() as PortraitPresetItem);
          setPortraitPresets(fetchedPresets);
        } else {
          setPortraitPresets(PORTRAIT_OPTIONS);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'portraitPresets');
      }
    );

    // I. Messages Collection Listener
    const messagesColRef = collection(db, 'messages');
    const unsubMessages = onSnapshot(
      messagesColRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const fetchedMessages = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as ContactMessage));
          fetchedMessages.sort((a, b) => (b.timestamp || '').localeCompare(a.timestamp || ''));
          setMessages(fetchedMessages);
        } else {
          setMessages([]);
        }
      },
      (error) => {
        // When not signed in as owner, Firestore security rules properly restrict read
        console.debug('Messages listener:', error.message);
      }
    );

    return () => {
      unsubProfile();
      unsubSettings();
      unsubAnalytics();
      unsubProjects();
      unsubSkills();
      unsubTimeline();
      unsubCerts();
      unsubPresets();
      unsubMessages();
    };
  }, []);

  // Admin Authentication Actions - strictly restricted to owner
  const loginAdmin = (_passcode: string): { success: boolean; error?: string } => {
    return {
      success: false,
      error: 'Passcode login is disabled. Please sign in with an authorized administrator account.',
    };
  };

  const loginWithGoogle = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        const userEmail = result.user.email?.toLowerCase();
        if (userEmail === 'sononeabhay6@gmail.com') {
          return { success: true };
        } else {
          // If unauthorized account signs in, sign out immediately
          await signOut(auth);
          return {
            success: false,
            error: 'Access Denied: The signed-in Google account does not have administrator privileges for this console.',
          };
        }
      }
      return { success: false, error: 'Sign-in cancelled or no account selected.' };
    } catch (err: unknown) {
      console.error('Google Sign-In error:', err);
      const message = err instanceof Error ? err.message : 'Google authentication encountered an error.';
      return {
        success: false,
        error: message,
      };
    }
  };

  const logoutAdmin = async (): Promise<void> => {
    try {
      await signOut(auth);
    } catch {}
  };

  // Projects CRUD (Database Operations)
  const addProject = async (projectData: Omit<Project, 'id' | 'number'>): Promise<void> => {
    const nextNumber = String(projects.length + 1).padStart(2, '0');
    const newId = `proj-${Date.now()}`;
    const newProject: Project = {
      ...projectData,
      id: newId,
      number: nextNumber,
    };
    setProjects((prev) => [newProject, ...prev]);
    try {
      await setDoc(doc(db, 'projects', newId), newProject);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${newId}`);
    }
  };

  const updateProject = async (id: string, updated: Partial<Project>): Promise<void> => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    try {
      await updateDoc(doc(db, 'projects', id), updated);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `projects/${id}`);
    }
  };

  const deleteProject = async (id: string): Promise<void> => {
    setProjects((prev) => {
      const filtered = prev.filter((p) => p.id !== id);
      return filtered.map((p, idx) => ({
        ...p,
        number: String(idx + 1).padStart(2, '0'),
      }));
    });
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
    }
  };

  const reorderProjects = async (startIndex: number, endIndex: number): Promise<void> => {
    const result = Array.from(projects);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    const reordered = result.map((p, idx) => ({
      ...p,
      number: String(idx + 1).padStart(2, '0'),
    }));
    setProjects(reordered);
    const batch = writeBatch(db);
    reordered.forEach((proj) => {
      batch.update(doc(db, 'projects', proj.id), { number: proj.number });
    });
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, 'projects');
    }
  };

  // Skills CRUD (Database Operations)
  const addSkill = async (categoryName: string, skill: { name: string; tooltip: string }): Promise<void> => {
    const targetCat = skills.find((c) => c.name.toLowerCase() === categoryName.toLowerCase());
    if (!targetCat) return;
    const catId = targetCat.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const updatedSkills = [...targetCat.skills, skill];
    setSkills((prev) =>
      prev.map((cat) =>
        cat.name.toLowerCase() === categoryName.toLowerCase()
          ? { ...cat, skills: updatedSkills }
          : cat
      )
    );
    try {
      await updateDoc(doc(db, 'skills', catId), { skills: updatedSkills });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `skills/${catId}`);
    }
  };

  const updateSkill = async (
    categoryName: string,
    skillName: string,
    updated: { name: string; tooltip: string }
  ): Promise<void> => {
    const targetCat = skills.find((c) => c.name.toLowerCase() === categoryName.toLowerCase());
    if (!targetCat) return;
    const catId = targetCat.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const updatedSkills = targetCat.skills.map((s) => (s.name === skillName ? updated : s));
    setSkills((prev) =>
      prev.map((cat) =>
        cat.name.toLowerCase() === categoryName.toLowerCase()
          ? { ...cat, skills: updatedSkills }
          : cat
      )
    );
    try {
      await updateDoc(doc(db, 'skills', catId), { skills: updatedSkills });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `skills/${catId}`);
    }
  };

  const deleteSkill = async (categoryName: string, skillName: string): Promise<void> => {
    const targetCat = skills.find((c) => c.name.toLowerCase() === categoryName.toLowerCase());
    if (!targetCat) return;
    const catId = targetCat.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const updatedSkills = targetCat.skills.filter((s) => s.name !== skillName);
    setSkills((prev) =>
      prev.map((cat) =>
        cat.name.toLowerCase() === categoryName.toLowerCase()
          ? { ...cat, skills: updatedSkills }
          : cat
      )
    );
    try {
      await updateDoc(doc(db, 'skills', catId), { skills: updatedSkills });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `skills/${catId}`);
    }
  };

  // Timeline CRUD (Database Operations)
  const addTimelineItem = async (item: TimelineItem): Promise<void> => {
    const id = `timeline-${Date.now()}`;
    setTimeline((prev) => [item, ...prev]);
    try {
      await setDoc(doc(db, 'timeline', id), item);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `timeline/${id}`);
    }
  };

  const updateTimelineItem = async (index: number, updated: TimelineItem): Promise<void> => {
    const id = `timeline-${index + 1}`;
    setTimeline((prev) => prev.map((item, idx) => (idx === index ? updated : item)));
    try {
      await setDoc(doc(db, 'timeline', id), updated);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `timeline/${id}`);
    }
  };

  const deleteTimelineItem = async (index: number): Promise<void> => {
    const id = `timeline-${index + 1}`;
    setTimeline((prev) => prev.filter((_, idx) => idx !== index));
    try {
      await deleteDoc(doc(db, 'timeline', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `timeline/${id}`);
    }
  };

  // Certifications CRUD (Database Operations)
  const addCertification = async (certData: Omit<CertificationItem, 'number'>): Promise<void> => {
    const nextNumber = String(certifications.length + 1).padStart(2, '0');
    const newCert: CertificationItem = {
      ...certData,
      number: nextNumber,
    };
    setCertifications((prev) => [...prev, newCert]);
    try {
      await setDoc(doc(db, 'certifications', `cert-${nextNumber}`), newCert);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `certifications/cert-${nextNumber}`);
    }
  };

  const updateCertification = async (number: string, updated: Partial<CertificationItem>): Promise<void> => {
    setCertifications((prev) =>
      prev.map((c) => (c.number === number ? { ...c, ...updated } : c))
    );
    try {
      await updateDoc(doc(db, 'certifications', `cert-${number}`), updated);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `certifications/cert-${number}`);
    }
  };

  const deleteCertification = async (number: string): Promise<void> => {
    setCertifications((prev) => {
      const filtered = prev.filter((c) => c.number !== number);
      return filtered.map((c, idx) => ({
        ...c,
        number: String(idx + 1).padStart(2, '0'),
      }));
    });
    try {
      await deleteDoc(doc(db, 'certifications', `cert-${number}`));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `certifications/cert-${number}`);
    }
  };

  // Messages CRUD (Database Operations)
  const addMessage = async (msg: { name: string; email: string; message: string }): Promise<void> => {
    const now = new Date();
    const formatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const id = `msg-${Date.now()}`;

    const newMsg: ContactMessage = {
      id,
      name: msg.name,
      email: msg.email,
      message: msg.message,
      timestamp: formatted,
      read: false,
    };

    // Optimistically update local state immediately
    setMessages((prev) => [newMsg, ...prev]);

    try {
      await setDoc(doc(db, 'messages', id), newMsg);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `messages/${id}`);
    }
  };

  const markMessageRead = async (id: string, read = true): Promise<void> => {
    // Optimistically toggle read status
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read } : m)));

    try {
      await updateDoc(doc(db, 'messages', id), { read });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `messages/${id}`);
    }
  };

  const deleteMessage = async (id: string): Promise<void> => {
    // Optimistically remove from state
    setMessages((prev) => prev.filter((m) => m.id !== id));

    try {
      await deleteDoc(doc(db, 'messages', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `messages/${id}`);
    }
  };

  // Profile & Settings (Database Operations)
  const updateProfile = async (updated: Partial<ProfileData>): Promise<void> => {
    const nextProfile = { ...profile, ...updated };
    setProfile(nextProfile);
    try {
      await setDoc(doc(db, 'portfolio', 'profile'), nextProfile, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'portfolio/profile');
    }
  };

  const updateSettings = async (updated: Partial<SiteSettings>): Promise<void> => {
    const nextSettings: SiteSettings = {
      ...settings,
      ...updated,
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    setSettings(nextSettings);
    try {
      await setDoc(doc(db, 'portfolio', 'settings'), nextSettings, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'portfolio/settings');
    }
  };

  const resetToDefaults = async (): Promise<void> => {
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'portfolio', 'profile'), INITIAL_PROFILE);
      batch.set(doc(db, 'portfolio', 'settings'), DEFAULT_SETTINGS);

      // Re-seed projects
      INITIAL_PROJECTS.forEach((p) => {
        batch.set(doc(db, 'projects', p.id), p);
      });
      // Re-seed skills
      INITIAL_SKILLS.forEach((s) => {
        const catId = s.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
        batch.set(doc(db, 'skills', catId), s);
      });
      // Re-seed timeline
      INITIAL_TIMELINE.forEach((t, i) => {
        const id = `timeline-${i + 1}`;
        batch.set(doc(db, 'timeline', id), t);
      });
      // Re-seed certs
      INITIAL_CERTIFICATIONS.forEach((c) => {
        const id = `cert-${c.number}`;
        batch.set(doc(db, 'certifications', id), c);
      });
      // Re-seed presets
      PORTRAIT_OPTIONS.forEach((pr) => {
        batch.set(doc(db, 'portraitPresets', pr.id), pr);
      });

      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'portfolio');
    }
  };

  // Portrait Presets (Database Operations)
  const addPortraitPreset = async (preset: PortraitPresetItem): Promise<void> => {
    try {
      await setDoc(doc(db, 'portraitPresets', preset.id), preset);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `portraitPresets/${preset.id}`);
    }
  };

  const deletePortraitPreset = async (id: string): Promise<void> => {
    try {
      await deleteDoc(doc(db, 'portraitPresets', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `portraitPresets/${id}`);
    }
  };

  const resetPortraitPresets = async (): Promise<void> => {
    try {
      const batch = writeBatch(db);
      PORTRAIT_OPTIONS.forEach((p) => {
        batch.set(doc(db, 'portraitPresets', p.id), p);
      });
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'portraitPresets');
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        skills,
        timeline,
        certifications,
        profile,
        settings,
        messages,
        portfolioViews,
        currentUser,
        isAdminAuthenticated,
        loginAdmin,
        loginWithGoogle,
        logoutAdmin,
        addProject,
        updateProject,
        deleteProject,
        reorderProjects,
        addSkill,
        updateSkill,
        deleteSkill,
        addTimelineItem,
        updateTimelineItem,
        deleteTimelineItem,
        addCertification,
        updateCertification,
        deleteCertification,
        addMessage,
        markMessageRead,
        deleteMessage,
        updateProfile,
        updateSettings,
        resetToDefaults,
        portraitPresets,
        addPortraitPreset,
        deletePortraitPreset,
        resetPortraitPresets,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
