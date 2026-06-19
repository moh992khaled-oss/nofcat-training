-- ============================================
-- NAFT Catering Training Website
-- Supabase Database Schema - COMPLETE FILE
-- ============================================
-- Instructions:
-- 1. Go to https://supabase.com and create a new project
-- 2. Navigate to SQL Editor
-- 3. Copy and paste this entire file
-- 4. Click "Run" to execute
-- 5. Create Storage buckets as described at the bottom
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'editor', 'moderator', 'user')),
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 2. PAGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content_ar TEXT,
  content_en TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'scheduled')),
  meta_description TEXT,
  featured_image TEXT,
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. NEWS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  excerpt_ar TEXT,
  excerpt_en TEXT,
  content_ar TEXT,
  content_en TEXT,
  category TEXT DEFAULT 'general',
  featured_image TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'scheduled')),
  published_at TIMESTAMP WITH TIME ZONE,
  author_id UUID REFERENCES public.users(id),
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 4. PROGRAMS TABLE (Training Courses)
-- ============================================
CREATE TABLE IF NOT EXISTS public.programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT,
  description_en TEXT,
  category TEXT NOT NULL CHECK (category IN ('technical', 'admin', 'tech')),
  hours INTEGER DEFAULT 0,
  level TEXT DEFAULT 'beginner',
  icon TEXT DEFAULT '📚',
  brochure_url TEXT,
  google_form_link TEXT,
  trainer_id UUID REFERENCES public.trainers(id),
  featured_image TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 5. TRAINERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.trainers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  title_ar TEXT,
  title_en TEXT,
  bio_ar TEXT,
  bio_en TEXT,
  avatar_url TEXT,
  email TEXT,
  phone TEXT,
  experience_years INTEGER DEFAULT 0,
  rating DECIMAL(2,1) DEFAULT 5.0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 6. TRAINEES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.trainees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  program_id UUID REFERENCES public.programs(id),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('active', 'completed', 'pending', 'suspended')),
  enrollment_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completion_date TIMESTAMP WITH TIME ZONE,
  certificate_id TEXT,
  attendance_rate DECIMAL(5,2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 7. CERTIFICATES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.certificates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  certificate_code TEXT UNIQUE NOT NULL,
  trainee_id UUID REFERENCES public.trainees(id) ON DELETE CASCADE,
  program_id UUID REFERENCES public.programs(id),
  issue_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  qr_code TEXT NOT NULL,
  verification_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 8. MESSAGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  reply TEXT,
  replied_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 9. PARTNERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.partners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_en TEXT,
  logo_url TEXT,
  website_url TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 10. STATS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  icon TEXT NOT NULL,
  number TEXT NOT NULL,
  label_ar TEXT NOT NULL,
  label_en TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true
);

-- ============================================
-- 11. MEDIA TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  filename TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT,
  file_size INTEGER,
  uploaded_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 12. SITE SETTINGS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 13. ACTIVITY LOG TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.activity_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id),
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trainers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trainees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

-- Helper function to check user role
CREATE OR REPLACE FUNCTION public.get_user_role(user_id UUID)
RETURNS TEXT AS $$
  SELECT role FROM public.users WHERE id = user_id;
$$ LANGUAGE SQL STABLE;

-- RLS Policies
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can view all users" ON public.users
  FOR SELECT USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Admins can update users" ON public.users
  FOR UPDATE USING (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "Admins can insert users" ON public.users
  FOR INSERT WITH CHECK (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "Anyone can view published pages" ON public.pages
  FOR SELECT USING (status = 'published' OR public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Admins/Editors can manage pages" ON public.pages
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Anyone can view published news" ON public.news
  FOR SELECT USING (status = 'published' OR public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Admins/Editors can manage news" ON public.news
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Anyone can view active programs" ON public.programs
  FOR SELECT USING (status = 'active' OR public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Admins/Editors can manage programs" ON public.programs
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Anyone can view active trainers" ON public.trainers
  FOR SELECT USING (is_active = true OR public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Admins/Editors can manage trainers" ON public.trainers
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Admins/Editors can view trainees" ON public.trainees
  FOR SELECT USING (public.get_user_role(auth.uid()) IN ('admin', 'editor', 'moderator'));

CREATE POLICY "Admins can manage trainees" ON public.trainees
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Anyone can verify certificates" ON public.certificates
  FOR SELECT USING (true);

CREATE POLICY "Admins/Editors can manage certificates" ON public.certificates
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Anyone can send messages" ON public.messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view messages" ON public.messages
  FOR SELECT USING (public.get_user_role(auth.uid()) IN ('admin', 'editor', 'moderator'));

CREATE POLICY "Admins can manage messages" ON public.messages
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Anyone can view active partners" ON public.partners
  FOR SELECT USING (is_active = true OR public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Admins/Editors can manage partners" ON public.partners
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Anyone can view stats" ON public.stats
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage stats" ON public.stats
  FOR ALL USING (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "Admins can manage media" ON public.media
  FOR ALL USING (public.get_user_role(auth.uid()) IN ('admin', 'editor'));

CREATE POLICY "Anyone can view settings" ON public.site_settings
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage settings" ON public.site_settings
  FOR ALL USING (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "Admins can view activity log" ON public.activity_log
  FOR SELECT USING (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "System can insert activity" ON public.activity_log
  FOR INSERT WITH CHECK (true);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_pages_slug ON public.pages(slug);
CREATE INDEX IF NOT EXISTS idx_pages_status ON public.pages(status);
CREATE INDEX IF NOT EXISTS idx_news_status ON public.news(status);
CREATE INDEX IF NOT EXISTS idx_news_published_at ON public.news(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_programs_category ON public.programs(category);
CREATE INDEX IF NOT EXISTS idx_programs_status ON public.programs(status);
CREATE INDEX IF NOT EXISTS idx_trainers_active ON public.trainers(is_active);
CREATE INDEX IF NOT EXISTS idx_trainees_status ON public.trainees(status);
CREATE INDEX IF NOT EXISTS idx_trainees_program ON public.trainees(program_id);
CREATE INDEX IF NOT EXISTS idx_messages_status ON public.messages(status);
CREATE INDEX IF NOT EXISTS idx_partners_active ON public.partners(is_active);
CREATE INDEX IF NOT EXISTS idx_stats_order ON public.stats(display_order);
CREATE INDEX IF NOT EXISTS idx_activity_user ON public.activity_log(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_created ON public.activity_log(created_at DESC);

-- ============================================
-- TRIGGERS
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_pages_updated_at BEFORE UPDATE ON public.pages
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_news_updated_at BEFORE UPDATE ON public.news
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_programs_updated_at BEFORE UPDATE ON public.programs
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_trainers_updated_at BEFORE UPDATE ON public.trainers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_trainees_updated_at BEFORE UPDATE ON public.trainees
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_partners_updated_at BEFORE UPDATE ON public.partners
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================
-- REALTIME SUBSCRIPTIONS
-- ============================================
ALTER PUBLICATION supabase_realtime ADD TABLE public.pages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.news;
ALTER PUBLICATION supabase_realtime ADD TABLE public.programs;
ALTER PUBLICATION supabase_realtime ADD TABLE public.trainers;
ALTER PUBLICATION supabase_realtime ADD TABLE public.partners;
ALTER PUBLICATION supabase_realtime ADD TABLE public.stats;
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.trainees;
ALTER PUBLICATION supabase_realtime ADD TABLE public.certificates;

-- ============================================
-- SEED DATA
-- ============================================

-- Insert default site settings
INSERT INTO public.site_settings (key, value) VALUES
  ('site_name_ar', 'شركة نفط للتموين'),
  ('site_name_en', 'NAFT Catering'),
  ('site_description_ar', 'حقول مواني النفطية - مركز تدريب معتمد'),
  ('site_description_en', 'Oil Ports Fields - Certified Training Center'),
  ('phone', '+966138000000'),
  ('whatsapp', '+966500000000'),
  ('email', 'training@naft-co.com'),
  ('address', 'عين زارة - السدرة - خلف ملكية المول'),
  ('primary_color', '#0B4D9B'),
  ('secondary_color', '#F28C38'),
  ('facebook', 'https://facebook.com/naft'),
  ('twitter', 'https://twitter.com/naft'),
  ('linkedin', 'https://linkedin.com/company/naft'),
  ('youtube', 'https://youtube.com/@naft'),
  ('instagram', 'https://instagram.com/naft'),
  ('google_maps_embed', '<iframe src="https://www.google.com/maps/embed?pb=..." width="100%" height="400"></iframe>')
ON CONFLICT (key) DO NOTHING;

-- Insert default stats
INSERT INTO public.stats (icon, number, label_ar, label_en, display_order, is_active) VALUES
  ('📚', '120', 'برنامج تدريبي', 'Training Program', 1, true),
  ('👥', '3500', 'متدرب', 'Trainee', 2, true),
  ('👨‍🏫', '45', 'مدرب خبير', 'Expert Trainer', 3, true),
  ('🏆', '15', 'سنة خبرة', 'Years Experience', 4, true),
  ('🎓', '2800', 'شهادة معتمدة', 'Certified Certificate', 5, true),
  ('🤝', '32', 'شراكة استراتيجية', 'Strategic Partner', 6, true);

-- Insert default partners
INSERT INTO public.partners (name, name_en, logo_url, display_order, is_active) VALUES
  ('أرامكو', 'Saudi Aramco', '🛢️', 1, true),
  ('جامعة الملك فهد', 'KFUPM', '🎓', 2, true),
  ('معهد الإدارة', 'IPA', '🏛️', 3, true),
  ('منشآت', 'Monshaat', '🏢', 4, true),
  ('هدف', 'HRDF', '💼', 5, true),
  ('نيوم', 'NEOM', '🏙️', 6, true),
  ('سابك', 'SABIC', '🏭', 7, true),
  ('الاتصالات', 'STC', '📡', 8, true);

-- ============================================
-- STORAGE BUCKETS
-- ============================================
-- Create these buckets manually in Supabase Dashboard > Storage:
--
-- 1. media (public) - for general media files
-- 2. brochures (public) - for course brochures
-- 3. certificates (public) - for certificate files
-- 4. avatars (public) - for user avatars

-- ============================================
-- ADMIN USER CREATION
-- ============================================
-- After running this SQL:
-- 1. Go to Authentication > Users in Supabase Dashboard
-- 2. Click "Add user" > "Create new user"
-- 3. Email: admin@naft-co.com
-- 4. Password: admin123
-- 5. Auto Confirm User: ON
-- 6. Click "Create user"
-- 7. Then run this SQL with the user's UUID:

-- INSERT INTO public.users (id, email, full_name, role, is_active)
-- VALUES ('PASTE-USER-UUID-HERE', 'admin@naft-co.com', 'المسؤول الرئيسي', 'admin', true);

COMMENT ON TABLE public.users IS 'User profiles linked to Supabase Auth';
COMMENT ON SCHEMA public IS 'NAFT Catering Training Website Database';