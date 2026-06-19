export const navItems = [
  { path: '/', ar: 'الرئيسية', en: 'Home' },
  { path: '/about', ar: 'من نحن', en: 'About' },
  { path: '/programs', ar: 'البرامج التدريبية', en: 'Programs' },
  { path: '/trainers', ar: 'المدربون', en: 'Trainers' },
  { path: '/news', ar: 'الأخبار', en: 'News' },
  { path: '/gallery', ar: 'المعرض', en: 'Gallery' },
  { path: '/library', ar: 'المكتبة', en: 'Library' },
  { path: '/contact', ar: 'اتصل بنا', en: 'Contact' },
];

export const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600',
    title: { ar: '', en: '' },
    subtitle: { ar: 'برامج تدريبية احترافية متخصصة في المجالات الفنية والإدارية والتقنية', en: 'Professional training programs in technical, administrative, and technology fields' },
    badge: { ar: '', en: '' },
  },
];

export const stats = [
  { icon: '📚', number: '120', label: { ar: 'برنامج تدريبي', en: 'Training Program' } },
  { icon: '👥', number: '3500', label: { ar: 'متدرب', en: 'Trainee' } },
  { icon: '👨‍🏫', number: '45', label: { ar: 'مدرب خبير', en: 'Expert Trainer' } },
  { icon: '🏆', number: '15', label: { ar: 'سنة خبرة', en: 'Years Experience' } },
  { icon: '🎓', number: '2800', label: { ar: 'شهادة معتمدة', en: 'Certified Certificate' } },
  { icon: '🤝', number: '32', label: { ar: 'شراكة استراتيجية', en: 'Strategic Partner' } },
];

export const programs = [
  { id: 1, cat: 'technical', title: { ar: 'فنون الطهي الاحترافي', en: 'Professional Culinary Arts' }, desc: { ar: 'أساسيات وتقنيات الطبخ العالمي للشيفات المحترفين', en: 'Basics and techniques of international cooking' }, icon: '👨‍🍳', hours: 40, level: 'متقدم' },
  { id: 2, cat: 'technical', title: { ar: 'الحلويات والمخبوزات', en: 'Pastry & Baking' }, desc: { ar: 'إعداد الحلويات الشرقية والغربية باحترافية عالية', en: 'Preparing oriental and western sweets' }, icon: '🥐', hours: 35, level: 'متوسط' },
  { id: 3, cat: 'technical', title: { ar: 'سلامة الغذاء HACCP', en: 'Food Safety HACCP' }, desc: { ar: 'معايير جودة وسلامة الغذاء العالمية', en: 'Food quality and safety standards' }, icon: '🛡️', hours: 24, level: 'أساسي' },
  { id: 4, cat: 'admin', title: { ar: 'القيادة والإشراف الفعال', en: 'Effective Leadership' }, desc: { ar: 'مهارات الإدارة الحديثة وقيادة الفرق بكفاءة', en: 'Modern management and team leadership' }, icon: '🎯', hours: 30, level: 'متقدم' },
  { id: 5, cat: 'admin', title: { ar: 'إدارة الوقت والإنتاجية', en: 'Time Management' }, desc: { ar: 'تنظيم المهام ورفع كفاءة العمل والإنتاجية', en: 'Organizing tasks and productivity' }, icon: '⏰', hours: 18, level: 'أساسي' },
  { id: 6, cat: 'admin', title: { ar: 'خدمة العملاء المتميزة', en: 'Customer Service' }, desc: { ar: 'فن التعامل مع العملاء بأسلوب احترافي', en: 'Art of professional customer interaction' }, icon: '🤝', hours: 24, level: 'متوسط' },
  { id: 7, cat: 'tech', title: { ar: 'تحليل البيانات Power BI', en: 'Power BI Analytics' }, desc: { ar: 'تحويل البيانات إلى تقارير ولوحات تفاعلية', en: 'Turning data into interactive dashboards' }, icon: '📊', hours: 36, level: 'متقدم' },
  { id: 8, cat: 'tech', title: { ar: 'الذكاء الاصطناعي', en: 'AI Fundamentals' }, desc: { ar: 'تطبيقات الذكاء الاصطناعي في بيئة العمل', en: 'AI applications in workplace' }, icon: '🧠', hours: 48, level: 'متقدم' },
  { id: 9, cat: 'tech', title: { ar: 'تحليل البيانات المتقدم', en: 'Advanced Data Analytics' }, desc: { ar: 'تحليل متقدم باستخدام Python و Excel', en: 'Advanced analysis with Python & Excel' }, icon: '📉', hours: 42, level: 'متقدم' },
];

export const trainers = [
  { id: 1, name: { ar: 'د. خالد محمد العتيبي', en: 'Dr. Khalid Al-Otaibi' }, title: { ar: 'خبير القيادة والإدارة', en: 'Leadership Expert' }, img: '👤', exp: 15, courses: 12, rating: 4.9 },
  { id: 2, name: { ar: 'أ. سارة علي الحربي', en: 'Sarah Ali Al-Harbi' }, title: { ar: 'مدربة فنون طهي', en: 'Culinary Trainer' }, img: '👤', exp: 12, courses: 18, rating: 4.8 },
  { id: 3, name: { ar: 'م. أحمد حسن السعيدي', en: 'Eng. Ahmed Al-Saeedi' }, title: { ar: 'محلل بيانات أول', en: 'Senior Data Analyst' }, img: '👤', exp: 14, courses: 22, rating: 4.9 },
  { id: 4, name: { ar: 'د. فاطمة الزهراني', en: 'Dr. Fatima Al-Zahrani' }, title: { ar: 'خبيرة سلامة الغذاء', en: 'Food Safety Expert' }, img: '👤', exp: 14, courses: 12, rating: 4.7 },
  { id: 5, name: { ar: 'م. عمر السعيدي', en: 'Eng. Omar Al-Saeedi' }, title: { ar: 'مدرب Power BI', en: 'Power BI Trainer' }, img: '👤', exp: 11, courses: 18, rating: 4.8 },
  { id: 6, name: { ar: 'د. عبدالله القحطاني', en: 'Dr. Abdullah Al-Qahtani' }, title: { ar: 'مدرب الذكاء الاصطناعي', en: 'AI Trainer' }, img: '👤', exp: 13, courses: 15, rating: 4.9 },
];

export const news = [
  { id: 1, title: { ar: 'إطلاق خطة تدريب 2026', en: 'Launching 2026 Plan' }, date: '2026-02-01', img: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500', excerpt: { ar: 'إطلاق الخطة التدريبية الشاملة لعام 2026م', en: 'Launching the 2026 training plan' } },
  { id: 2, title: { ar: 'تخريج دفعة سلامة الغذاء', en: 'Food Safety Graduation' }, date: '2026-01-20', img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500', excerpt: { ar: 'احتفال بتخريج 50 متدرباً في سلامة الغذاء', en: '50 trainees graduated in food safety' } },
  { id: 3, title: { ar: 'شراكة مع SolidWorks', en: 'Partnership with SolidWorks' }, date: '2026-01-15', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500', excerpt: { ar: 'توقيع شراكة استراتيجية في التدريب الهندسي', en: 'Strategic partnership in engineering training' } },
  { id: 4, title: { ar: 'برنامج الموظف الرقمي', en: 'Digital Employee Program' }, date: '2026-01-10', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=500', excerpt: { ar: 'انطلاق برنامج تأهيل الموظفين رقمياً', en: 'Digital employee qualification program' } },
  { id: 5, title: { ar: 'تخريج الدفعة 12', en: '12th Batch Graduation' }, date: '2025-12-20', img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500', excerpt: { ar: 'حفل تخريج الدفعة الثانية عشرة', en: '12th batch graduation ceremony' } },
  { id: 6, title: { ar: 'إطلاق دورة AI', en: 'AI Course Launched' }, date: '2025-12-15', img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500', excerpt: { ar: 'إطلاق دورة متقدمة في الذكاء الاصطناعي', en: 'Advanced AI course launched' } },
];

export const partners = [
  { name: 'أرامكو', logo: '🛢️' },
  { name: 'جامعة الملك فهد', logo: '🎓' },
  { name: 'معهد الإدارة', logo: '🏛️' },
  { name: 'منشآت', logo: '🏢' },
  { name: 'هدف', logo: '💼' },
  { name: 'الغرفة التجارية', logo: '🏪' },
  { name: 'نيوم', logo: '🏙️' },
  { name: 'سابك', logo: '🏭' },
];

export const testimonials = [
  { id: 1, name: { ar: 'أحمد المنصور', en: 'Ahmed Al-Mansour' }, role: { ar: 'مدير عمليات', en: 'Operations Manager' }, text: { ar: 'تجربة تدريبية رائعة! المدربون محترفون والمحتوى عملي.', en: 'Great training experience!' }, rating: 5 },
  { id: 2, name: { ar: 'فاطمة الحربي', en: 'Fatima Al-Harbi' }, role: { ar: 'أخصائية سلامة', en: 'Safety Specialist' }, text: { ar: 'استفدت كثيراً من دورات سلامة الغذاء. شكراً للفريق.', en: 'Great benefit from food safety courses.' }, rating: 5 },
  { id: 3, name: { ar: 'خالد العتيبي', en: 'Khalid Al-Otaibi' }, role: { ar: 'محلل بيانات', en: 'Data Analyst' }, text: { ar: 'دورة Power BI كانت من أفضل الدورات التي حضرتها.', en: 'Power BI course was excellent.' }, rating: 5 },
];

export const gallery = [
  { id: 1, type: 'image', url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600', title: { ar: 'قاعة التدريب الرئيسية', en: 'Main Training Hall' } },
  { id: 2, type: 'image', url: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600', title: { ar: 'ورشة عمل فنية', en: 'Technical Workshop' } },
  { id: 3, type: 'image', url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600', title: { ar: 'حفل تخريج', en: 'Graduation Ceremony' } },
  { id: 4, type: 'image', url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600', title: { ar: 'مختبر الحاسب', en: 'Computer Lab' } },
  { id: 5, type: 'image', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600', title: { ar: 'مطبخ التدريب', en: 'Training Kitchen' } },
  { id: 6, type: 'image', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600', title: { ar: 'مكتبة المركز', en: 'Center Library' } },
];

export const libraryResources = [
  { id: 1, type: 'pdf', title: { ar: 'دليل سلامة الغذاء الشامل', en: 'Food Safety Guide' }, size: '4.2 MB' },
  { id: 2, type: 'pdf', title: { ar: 'كتيب فنون الطهي', en: 'Culinary Handbook' }, size: '8.5 MB' },
  { id: 3, type: 'video', title: { ar: 'شرح Power BI للمبتدئين', en: 'Power BI Tutorial' }, duration: '1:30:00' },
  { id: 4, type: 'video', title: { ar: 'أساسيات القيادة الفعالة', en: 'Leadership Basics' }, duration: '45:20' },
  { id: 5, type: 'guide', title: { ar: 'دليل خدمة العملاء', en: 'Customer Service Guide' }, size: '2.1 MB' },
  { id: 6, type: 'article', title: { ar: 'بناء ثقافة التعلم المستمر', en: 'Continuous Learning' }, size: '7 min read' },
];

export const calendarEvents = [
  { id: 1, titleAr: 'فنون الطهي الاحترافي', titleEn: 'Professional Culinary Arts', date: '2026-02-15', time: '09:00', location: 'مطبخ التدريب', status: 'open' as const },
  { id: 2, titleAr: 'سلامة الغذاء HACCP', titleEn: 'Food Safety HACCP', date: '2026-02-20', time: '10:00', location: 'قاعة 2', status: 'open' as const },
  { id: 3, titleAr: 'القيادة والإشراف', titleEn: 'Leadership', date: '2026-02-25', time: '08:00', location: 'قاعة المؤتمرات', status: 'open' as const },
  { id: 4, titleAr: 'إدارة الوقت', titleEn: 'Time Management', date: '2026-03-01', time: '09:00', location: 'قاعة 1', status: 'upcoming' as const },
  { id: 5, titleAr: 'تحليل البيانات Power BI', titleEn: 'Power BI', date: '2026-03-05', time: '10:00', location: 'معمل الحاسب', status: 'open' as const },
  { id: 6, titleAr: 'الذكاء الاصطناعي', titleEn: 'AI Fundamentals', date: '2026-03-10', time: '09:00', location: 'معمل الحاسب', status: 'open' as const },
];

export const faqs = [
  { q: { ar: 'كيف يمكنني التسجيل في دورة؟', en: 'How can I register?' }, a: { ar: 'يمكنك التسجيل من خلال الموقع عبر صفحة الدورات، أو عبر نموذج التسجيل الإلكتروني.', en: 'You can register through the website courses page.' } },
  { q: { ar: 'هل الشهادات معتمدة دولياً؟', en: 'Are certificates internationally recognized?' }, a: { ar: 'نعم، شهاداتنا معتمدة محلياً ودولياً وقابلة للتحقق عبر QR Code.', en: 'Yes, our certificates are locally and internationally certified with QR verification.' } },
  { q: { ar: 'هل يمكن التسجيل عبر Google Form؟', en: 'Can I register via Google Form?' }, a: { ar: 'نعم، نوفر روابط Google Form مخصصة لكل دورة.', en: 'Yes, we provide dedicated Google Form links for each course.' } },
  { q: { ar: 'كم مدة الدورات التدريبية؟', en: 'How long are the courses?' }, a: { ar: 'تتراوح مدة الدورات من 18 إلى 60 ساعة تدريبية.', en: 'Courses range from 18 to 60 training hours.' } },
];

export interface Course {
  id: number;
  cat: 'technical' | 'admin' | 'tech';
  title: { ar: string; en: string };
  desc: { ar: string; en: string };
  icon: string;
  hours: number;
  level: string;
  brochure?: string;
  registrationLink?: string;
}

export interface Trainer {
  id: number;
  name: { ar: string; en: string };
  title: { ar: string; en: string };
  img: string;
  exp: number;
  courses: number;
  rating: number;
}

export interface NewsItem {
  id: number;
  title: { ar: string; en: string };
  date: string;
  img: string;
  excerpt: { ar: string; en: string };
}

export interface CalendarEvent {
  id: number;
  titleAr: string;
  titleEn: string;
  date: string;
  time: string;
  location: string;
  status: 'open' | 'upcoming' | 'full';
}