import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Lang = 'ar' | 'en';

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const translations: Record<string, { ar: string; en: string }> = {
  // Navigation
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.about': { ar: 'عن الشركة', en: 'About' },
  'nav.services': { ar: 'الخدمات', en: 'Services' },
  'nav.training': { ar: 'التدريب', en: 'Training' },
  'nav.certificates': { ar: 'الاعتمادات', en: 'Certificates' },
  'nav.news': { ar: 'الأخبار', en: 'News' },
  'nav.clients': { ar: 'عملاؤنا', en: 'Clients' },
  'nav.contact': { ar: 'تواصل معنا', en: 'Contact' },
  'nav.plans': { ar: 'خطط التدريب', en: 'Training Plans' },

  // Hero
  'hero.slide1.title': { ar: 'شركة نفط للتموين والتأهيل', en: 'NAFT Catering & Qualification' },
  'hero.slide1.subtitle': { ar: 'نقدم خدمات ذات جودة عالية في مجال التدريب المهني والتأهيل', en: 'We provide high-quality services in vocational training and qualification' },
  'hero.slide2.title': { ar: 'خدمات تدريبية متكاملة', en: 'Comprehensive Training Services' },
  'hero.slide2.subtitle': { ar: 'لدينا فريق من أفضل المدربين المعتمدين دولياً', en: 'We have a team of the best internationally certified trainers' },
  'hero.slide3.title': { ar: 'قاعات تدريبية مجهزة', en: 'Equipped Training Halls' },
  'hero.slide3.subtitle': { ar: 'قاعات مجهزة بأحدث الوسائل والتقنيات التعليمية', en: 'Halls equipped with the latest educational tools and technologies' },
  'hero.cta.more': { ar: 'اعرف المزيد', en: 'Learn More' },
  'hero.cta.contact': { ar: 'تواصل معنا', en: 'Contact Us' },

  // About
  'about.title': { ar: 'شركة نفط للتموين والتأهيل', en: 'NAFT Catering & Qualification' },
  'about.subtitle': { ar: 'شركة رائدة متخصصة في خدمات التدريب والتأهيل المهني', en: 'A leading company specialized in training and professional qualification services' },
  'about.description': {
    ar: 'شـركة نفط للتمـوين والتأهيـل هي شركة متخصصة معتمدة اعتماد مؤسسي وبرامجي، تعنى بشئون التدريب والاستشارات وتساهم في تنمية الموارد البشرية، وذلك بالتعاون مع خيرة الخبرات المحلية والعربية والدولية. حصلت الشركة على العديد من الجوائز كأفضل مركز تدريبي على المستوى المحلي والإقليمي.',
    en: 'NAFT Catering & Qualification is a specialized, institutionally and programmatically accredited company that focuses on training and consulting, contributing to the development of human resources in collaboration with the best local, Arab, and international expertise. The company has won many awards as the best training center at the local and regional levels.'
  },

  // Services
  'services.tagline': { ar: 'خدمات متكاملة', en: 'Comprehensive Services' },
  'services.title': { ar: 'خدمات تطوير الموارد البشرية للمؤسسات', en: 'Human Resources Development Services for Institutions' },
  'services.description': {
    ar: 'تمتلك الشركة خبرات محلية وتعاون دولي مع شركاء استراتيجيين متخصصين في مجال التدريب والتطوير المهني. نقدم مقترحات ودراسات فنية لتطوير الموارد البشرية للمؤسسات على حسب احتياجها وخططها المستقبلية.',
    en: 'The company has local expertise and international cooperation with strategic partners specialized in training and professional development. We provide proposals and technical studies to develop human resources for institutions based on their needs and future plans.'
  },
  'services.feature1': { ar: 'شهادات معتمدة دولياً ومحلياً', en: 'Internationally and locally certified certificates' },
  'services.feature2': { ar: 'مدربين خبراء ومعتمدون', en: 'Expert certified trainers' },
  'services.feature3': { ar: 'قاعات تعليمية مجهزة', en: 'Equipped educational halls' },
  'services.feature4': { ar: 'تعاونات دولية في التدريب', en: 'International training partnerships' },
  'services.feature5': { ar: 'مؤتمرات وندوات مستمرة', en: 'Continuous conferences and seminars' },
  'services.feature6': { ar: 'ورش عمل تطبيقية', en: 'Practical workshops' },

  // Training
  'training.tagline': { ar: 'دورات تدريبية شاملة', en: 'Comprehensive Training Courses' },
  'training.title': { ar: 'بجودة عالية ومع مدربين محترفين', en: 'High Quality with Professional Trainers' },
  'training.description': {
    ar: 'تقدم الشركة العديد من الدورات التدريبية بشكل مستمر ودوري في العديد من المجالات بشهادات دولية ومحلية معتمدة وبمعايير جودة عالية.',
    en: 'The company offers many training courses continuously and periodically in many fields with internationally and locally certified certificates and high quality standards.'
  },
  'training.service1.title': { ar: 'دورات تدريبية', en: 'Training Courses' },
  'training.service1.desc': {
    ar: 'دورات تدريبية بشهادات مهنية عالمية داخل وخارج ليبيا يقدمها أفضل المدربين المعتمدين',
    en: 'Training courses with international professional certificates inside and outside Libya provided by the best certified trainers'
  },
  'training.service2.title': { ar: 'الاستشارات والدراسات', en: 'Consulting & Studies' },
  'training.service2.desc': {
    ar: 'تتميز الشركة بقدرتها على تقديم الدراسات والبحوث والاستشارات المتخصصة في مجال التدريب',
    en: 'The company is distinguished by its ability to provide specialized studies, research, and consulting in the field of training'
  },
  'training.service3.title': { ar: 'شهادات دولية', en: 'International Certificates' },
  'training.service3.desc': {
    ar: 'شهادات دولية معتمدة بناءً على الأداء والاختبارات العملية للمؤسسات الأكاديمية وقوى العمل',
    en: 'Certified international certificates based on performance and practical tests for academic institutions and workforce'
  },

  // Course categories
  'course.it': { ar: 'تقنية المعلومات', en: 'Information Technology' },
  'course.engineering': { ar: 'الهندسة', en: 'Engineering' },
  'course.hr': { ar: 'الموارد البشرية', en: 'Human Resources' },
  'course.accounting': { ar: 'المحاسبة', en: 'Accounting' },
  'course.business': { ar: 'إدارة الأعمال والمشاريع', en: 'Business & Project Management' },
  'course.leadership': { ar: 'قيادة المؤسسات', en: 'Institutional Leadership' },
  'course.medical': { ar: 'الطب', en: 'Medical' },
  'course.law': { ar: 'الحقوق والقانون', en: 'Law & Legal' },
  'course.culinary': { ar: 'فنون الطهي', en: 'Culinary Arts' },
  'course.food': { ar: 'سلامة الغذاء', en: 'Food Safety' },

  // Certificates
  'certs.title': { ar: 'شهادات واعتمادات نفخر بها', en: 'Certificates and Accreditations We Are Proud Of' },
  'certs.description': {
    ar: 'حققت الشركة العديد من الجوائز كأفضل مركز تدريبي مقدمة من الجهات الرسمية والمعتمدة، كما حققت الشركة العديد من شهادات المشاركات والاعتمادات الدولية.',
    en: 'The company has won many awards as the best training center presented by official and accredited entities, and has also obtained many participation certificates and international accreditations.'
  },
  'certs.item1': { ar: 'منح الشركة الترتيب الأول في جائزة التميز في جودة التدريب على المستوى المحلي', en: 'Awarded first place in the Excellence in Training Quality Award at the local level' },
  'certs.item2': { ar: 'الترتيب الثالث في جائزة أفضل مركز تدريبي للعام من اليونسكو', en: 'Third place in the Best Training Center Award for the Year from UNESCO' },
  'certs.item3': { ar: 'شهادة اعتماد مؤسسي وبرامجي من مركز ضمان الجودة', en: 'Institutional and programmatic accreditation certificate from the Quality Assurance Center' },

  // News
  'news.title': { ar: 'أخبارنا', en: 'Our News' },
  'news.read.more': { ar: 'اعرف المزيد', en: 'Read More' },

  // Clients
  'clients.title': { ar: 'عملاؤنا', en: 'Our Clients' },
  'clients.description': {
    ar: 'منذ انطلاقتنا حرصنا على توفير جميع متطلبات الشركات لتطوير الموارد البشرية لديها وقدمنا خدماتنا للعديد من المؤسسات والشركات العامة والخاصة.',
    en: 'Since our launch, we have been keen to provide all the requirements of companies to develop their human resources and have provided our services to many public and private institutions and companies.'
  },

  // Training Plans
  'plans.title': { ar: 'ملفات خطط التدريب', en: 'Training Plan Files' },
  'plans.download': { ar: 'تحميل', en: 'Download' },
  'plans.month.jan': { ar: 'يناير', en: 'January' },
  'plans.month.feb': { ar: 'فبراير', en: 'February' },
  'plans.month.mar': { ar: 'مارس', en: 'March' },
  'plans.month.apr': { ar: 'أبريل', en: 'April' },
  'plans.month.may': { ar: 'مايو', en: 'May' },
  'plans.month.jun': { ar: 'يونيو', en: 'June' },
  'plans.month.jul': { ar: 'يوليو', en: 'July' },
  'plans.month.aug': { ar: 'أغسطس', en: 'August' },
  'plans.month.sep': { ar: 'سبتمبر', en: 'September' },
  'plans.month.oct': { ar: 'أكتوبر', en: 'October' },
  'plans.month.nov': { ar: 'نوفمبر', en: 'November' },
  'plans.month.dec': { ar: 'ديسمبر', en: 'December' },

  // Contact
  'contact.title': { ar: 'تواصل معنا', en: 'Contact Us' },
  'contact.subtitle': { ar: 'نحن نعمل لخدمتكم وتوفير أفضل حلول التدريب لكم', en: 'We work to serve you and provide the best training solutions' },
  'contact.hours': { ar: '7/24', en: '24/7' },
  'contact.description': {
    ar: 'للحصول على خدماتنا يمكنكم التواصل مع الفريق الإداري للشركة من خلال الاتصال الهاتفي أو ملء النموذج التالي، سنقوم بالرد على استفساراتكم بأسرع وقت.',
    en: 'To get our services, you can contact the company\'s administrative team by phone or fill in the following form, and we will respond to your inquiries as soon as possible.'
  },
  'contact.form.name': { ar: 'الاسم الكامل', en: 'Full Name' },
  'contact.form.email': { ar: 'البريد الإلكتروني', en: 'Email' },
  'contact.form.phone': { ar: 'رقم الهاتف', en: 'Phone Number' },
  'contact.form.subject': { ar: 'الموضوع', en: 'Subject' },
  'contact.form.message': { ar: 'رسالتك', en: 'Your Message' },
  'contact.form.send': { ar: 'إرسال الرسالة', en: 'Send Message' },

  // Footer
  'footer.about.title': { ar: 'عن الشركة', en: 'About Company' },
  'footer.about.text': {
    ar: 'معتمدة من الجهات الرسمية، وهي من الشركات الرائدة المتحصلة على الاعتماد المؤسسي والبرامجي من مركز ضمان الجودة والمعايرة المهنية.',
    en: 'Accredited by official authorities, it is one of the leading companies that have obtained institutional and programmatic accreditation from the Quality Assurance Center.'
  },
  'footer.sitemap': { ar: 'خريطة الموقع', en: 'Sitemap' },
  'footer.follow': { ar: 'تابعنا', en: 'Follow Us' },
  'footer.rights': { ar: 'جميع الحقوق محفوظة', en: 'All Rights Reserved' },

  // Stats
  'stats.courses': { ar: 'دورة تدريبية', en: 'Training Courses' },
  'stats.trainees': { ar: 'متدرب', en: 'Trainees' },
  'stats.trainers': { ar: 'مدرب', en: 'Trainers' },
  'stats.years': { ar: 'سنة خبرة', en: 'Years Experience' },
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ar');

  const toggleLang = () => setLang(prev => prev === 'ar' ? 'en' : 'ar');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.dir = dir;
  }, [lang, dir]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
