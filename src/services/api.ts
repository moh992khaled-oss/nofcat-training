import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  programs as localPrograms,
  trainers as localTrainers,
  news as localNews,
  stats as localStats,
  partners as localPartners,
  calendarEvents as localEvents,
} from '../data/siteData';

// ============================================
// Types matching Supabase Database schema
// ============================================
export interface Program {
  id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  category: 'technical' | 'admin' | 'tech';
  hours: number;
  level: string;
  icon: string;
  brochure_url: string | null;
  google_form_link: string | null;
  trainer_id: string | null;
  featured_image: string | null;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export interface Trainer {
  id: string;
  name_ar: string;
  name_en: string;
  title_ar: string | null;
  title_en: string | null;
  bio_ar: string | null;
  bio_en: string | null;
  avatar_url: string | null;
  email: string | null;
  phone: string | null;
  experience_years: number;
  rating: number;
  is_active: boolean;
}

export interface NewsItem {
  id: string;
  title_ar: string;
  title_en: string;
  excerpt_ar: string;
  excerpt_en: string;
  content_ar: string | null;
  content_en: string | null;
  category: string;
  featured_image: string;
  status: 'draft' | 'published' | 'scheduled';
  published_at: string | null;
  views: number;
}

export interface Partner {
  id: string;
  name: string;
  name_en: string | null;
  logo_url: string;
  website_url: string | null;
  display_order: number;
  is_active: boolean;
}

export interface Stat {
  id: string;
  icon: string;
  number: string;
  label_ar: string;
  label_en: string;
  display_order: number;
  is_active: boolean;
}

export interface CalendarEvent {
  id: string;
  title_ar: string;
  title_en: string;
  date: string;
  time: string;
  location: string;
  status: 'open' | 'upcoming' | 'full';
}

export interface Page {
  id: string;
  title_ar: string;
  title_en: string;
  slug: string;
  content_ar: string | null;
  content_en: string | null;
  status: 'draft' | 'published' | 'scheduled';
  meta_description: string | null;
  featured_image: string | null;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  reply: string | null;
  replied_at: string | null;
  created_at: string;
}

export interface Trainee {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  program_id: string | null;
  status: 'active' | 'completed' | 'pending' | 'suspended';
  enrollment_date: string;
  certificate_id: string | null;
  attendance_rate: number;
}

// ============================================
// Helper: Detect if we should use Supabase
// ============================================
const useSupabase = () => isSupabaseConfigured();

// ============================================
// PROGRAMS API
// ============================================
export const programsApi = {
  async getAll(): Promise<Program[]> {
    if (!useSupabase()) return localPrograms as unknown as Program[];
    const { data, error } = await supabase.from('programs').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async getActive(): Promise<Program[]> {
    if (!useSupabase()) return localPrograms as unknown as Program[];
    const { data, error } = await supabase.from('programs').select('*').eq('status', 'active').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async create(program: Partial<Program>): Promise<Program> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('programs').insert(program).select().single();
    if (error) throw error;
    return data;
  },
  async update(id: string, updates: Partial<Program>): Promise<Program> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('programs').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async delete(id: string): Promise<void> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { error } = await supabase.from('programs').delete().eq('id', id);
    if (error) throw error;
  },
};

// ============================================
// TRAINERS API
// ============================================
export const trainersApi = {
  async getAll(): Promise<Trainer[]> {
    if (!useSupabase()) return localTrainers as unknown as Trainer[];
    const { data, error } = await supabase.from('trainers').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async getActive(): Promise<Trainer[]> {
    if (!useSupabase()) return localTrainers as unknown as Trainer[];
    const { data, error } = await supabase.from('trainers').select('*').eq('is_active', true);
    if (error) throw error;
    return data || [];
  },
  async create(trainer: Partial<Trainer>): Promise<Trainer> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('trainers').insert(trainer).select().single();
    if (error) throw error;
    return data;
  },
  async update(id: string, updates: Partial<Trainer>): Promise<Trainer> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('trainers').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async delete(id: string): Promise<void> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { error } = await supabase.from('trainers').delete().eq('id', id);
    if (error) throw error;
  },
};

// ============================================
// NEWS API
// ============================================
export const newsApi = {
  async getAll(): Promise<NewsItem[]> {
    if (!useSupabase()) return localNews as unknown as NewsItem[];
    const { data, error } = await supabase.from('news').select('*').order('published_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async getPublished(): Promise<NewsItem[]> {
    if (!useSupabase()) return localNews as unknown as NewsItem[];
    const { data, error } = await supabase.from('news').select('*').eq('status', 'published').order('published_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async create(news: Partial<NewsItem>): Promise<NewsItem> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('news').insert(news).select().single();
    if (error) throw error;
    return data;
  },
  async update(id: string, updates: Partial<NewsItem>): Promise<NewsItem> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('news').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async delete(id: string): Promise<void> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { error } = await supabase.from('news').delete().eq('id', id);
    if (error) throw error;
  },
};

// ============================================
// PARTNERS API
// ============================================
export const partnersApi = {
  async getAll(): Promise<Partner[]> {
    if (!useSupabase()) return localPartners as unknown as Partner[];
    const { data, error } = await supabase.from('partners').select('*').order('display_order');
    if (error) throw error;
    return data || [];
  },
  async getActive(): Promise<Partner[]> {
    if (!useSupabase()) return localPartners as unknown as Partner[];
    const { data, error } = await supabase.from('partners').select('*').eq('is_active', true).order('display_order');
    if (error) throw error;
    return data || [];
  },
  async create(partner: Partial<Partner>): Promise<Partner> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('partners').insert(partner).select().single();
    if (error) throw error;
    return data;
  },
  async update(id: string, updates: Partial<Partner>): Promise<Partner> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('partners').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async delete(id: string): Promise<void> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { error } = await supabase.from('partners').delete().eq('id', id);
    if (error) throw error;
  },
};

// ============================================
// STATS API
// ============================================
export const statsApi = {
  async getAll(): Promise<Stat[]> {
    if (!useSupabase()) return localStats as unknown as Stat[];
    const { data, error } = await supabase.from('stats').select('*').order('display_order');
    if (error) throw error;
    return data || [];
  },
  async getActive(): Promise<Stat[]> {
    if (!useSupabase()) return localStats as unknown as Stat[];
    const { data, error } = await supabase.from('stats').select('*').eq('is_active', true).order('display_order');
    if (error) throw error;
    return data || [];
  },
  async create(stat: Partial<Stat>): Promise<Stat> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('stats').insert(stat).select().single();
    if (error) throw error;
    return data;
  },
  async update(id: string, updates: Partial<Stat>): Promise<Stat> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('stats').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async delete(id: string): Promise<void> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { error } = await supabase.from('stats').delete().eq('id', id);
    if (error) throw error;
  },
};

// ============================================
// PAGES API
// ============================================
export const pagesApi = {
  async getAll(): Promise<Page[]> {
    if (!useSupabase()) return [];
    const { data, error } = await supabase.from('pages').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async getPublished(): Promise<Page[]> {
    if (!useSupabase()) return [];
    const { data, error } = await supabase.from('pages').select('*').eq('status', 'published');
    if (error) throw error;
    return data || [];
  },
  async getBySlug(slug: string): Promise<Page | null> {
    if (!useSupabase()) return null;
    const { data, error } = await supabase.from('pages').select('*').eq('slug', slug).single();
    if (error) return null;
    return data;
  },
  async create(page: Partial<Page>): Promise<Page> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('pages').insert(page).select().single();
    if (error) throw error;
    return data;
  },
  async update(id: string, updates: Partial<Page>): Promise<Page> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('pages').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async delete(id: string): Promise<void> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { error } = await supabase.from('pages').delete().eq('id', id);
    if (error) throw error;
  },
};

// ============================================
// MESSAGES API
// ============================================
export const messagesApi = {
  async getAll(): Promise<Message[]> {
    if (!useSupabase()) return [];
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async send(message: Partial<Message>): Promise<Message> {
    // Always send (works in demo mode too, just stored locally)
    if (!useSupabase()) {
      console.log('Demo mode: Message would be sent:', message);
      return { id: Date.now().toString(), ...message, status: 'new' } as Message;
    }
    const { data, error } = await supabase.from('messages').insert(message).select().single();
    if (error) throw error;
    return data;
  },
  async reply(id: string, reply: string): Promise<Message> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('messages').update({
      status: 'replied',
      reply,
      replied_at: new Date().toISOString(),
    }).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async delete(id: string): Promise<void> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { error } = await supabase.from('messages').delete().eq('id', id);
    if (error) throw error;
  },
};

// ============================================
// TRAINEES API
// ============================================
export const traineesApi = {
  async getAll(): Promise<Trainee[]> {
    if (!useSupabase()) return [];
    const { data, error } = await supabase.from('trainees').select('*').order('enrollment_date', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  async register(trainee: Partial<Trainee>): Promise<Trainee> {
    if (!useSupabase()) {
      console.log('Demo mode: Trainee would be registered:', trainee);
      return { id: Date.now().toString(), ...trainee } as Trainee;
    }
    const { data, error } = await supabase.from('trainees').insert(trainee).select().single();
    if (error) throw error;
    return data;
  },
  async update(id: string, updates: Partial<Trainee>): Promise<Trainee> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('trainees').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
};

// ============================================
// CALENDAR API
// ============================================
export const calendarApi = {
  async getAll(): Promise<CalendarEvent[]> {
    if (!useSupabase()) return (localEvents as unknown) as CalendarEvent[];
    const { data, error } = await supabase.from('calendar_events').select('*').order('date');
    if (error) throw error;
    return data || [];
  },
  async create(event: Partial<CalendarEvent>): Promise<CalendarEvent> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('calendar_events').insert(event).select().single();
    if (error) throw error;
    return data;
  },
  async update(id: string, updates: Partial<CalendarEvent>): Promise<CalendarEvent> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { data, error } = await supabase.from('calendar_events').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },
  async delete(id: string): Promise<void> {
    if (!useSupabase()) throw new Error('Supabase not configured');
    const { error } = await supabase.from('calendar_events').delete().eq('id', id);
    if (error) throw error;
  },
};

// ============================================
// MEDIA UPLOAD API
// ============================================
export const mediaApi = {
  async upload(file: File, bucket: string = 'media'): Promise<string> {
    if (!useSupabase()) {
      console.log('Demo mode: File would be uploaded:', file.name);
      return URL.createObjectURL(file);
    }
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${bucket}/${fileName}`;

    const { error } = await supabase.storage.from(bucket).upload(filePath, file);
    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return publicUrl;
  },
  async delete(fileUrl: string, bucket: string = 'media'): Promise<void> {
    if (!useSupabase()) return;
    const path = fileUrl.split(`${bucket}/`)[1];
    if (!path) return;
    const { error } = await supabase.storage.from(bucket).remove([path]);
    if (error) throw error;
  },
};

// ============================================
// SETTINGS API
// ============================================
export const settingsApi = {
  async getAll(): Promise<Record<string, string>> {
    if (!useSupabase()) return {};
    const { data, error } = await supabase.from('site_settings').select('key, value');
    if (error) throw error;
    const settings: Record<string, string> = {};
    (data || []).forEach((row: { key: string; value: string }) => {
      settings[row.key] = row.value;
    });
    return settings;
  },
  async get(key: string): Promise<string | null> {
    if (!useSupabase()) return null;
    const { data, error } = await supabase.from('site_settings').select('value').eq('key', key).single();
    if (error) return null;
    return data?.value || null;
  },
  async set(key: string, value: string): Promise<void> {
    if (!useSupabase()) {
      console.log('Demo mode: Setting would be saved:', { key, value });
      return;
    }
    const { error } = await supabase.from('site_settings').upsert({ key, value });
    if (error) throw error;
  },
};

// ============================================
// EXPORT ALL
// ============================================
export default {
  programs: programsApi,
  trainers: trainersApi,
  news: newsApi,
  partners: partnersApi,
  stats: statsApi,
  pages: pagesApi,
  messages: messagesApi,
  trainees: traineesApi,
  calendar: calendarApi,
  media: mediaApi,
  settings: settingsApi,
  isConfigured: isSupabaseConfigured,
};