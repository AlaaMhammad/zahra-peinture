import { motion } from 'motion/react';
import { Link } from 'react-router';
import logo from 'figma:asset/713e10d579f66f57491ba40e5f98bb31b50ee294.png';

export function BlogList() {
  const articles = [
    {
      id: 'article-1',
      title: 'كيف بنينا تطبيق ZAHRA PEINTURE مع Hoska Dev',
      excerpt: 'رحلة تطوير تطبيق موبايل متنقل احترافي من الفكرة إلى التنفيذ، وكيف ساعدتنا Hoska Dev في تحويل رؤيتنا إلى واقع',
      date: '15 مارس 2026',
      readTime: '10 دقائق',
      category: 'تطوير التطبيقات'
    },
    {
      id: 'article-2',
      title: 'أهمية تجربة المستخدم في تطبيقات الخدمات المتنقلة',
      excerpt: 'كيف صممت Hoska Dev تجربة مستخدم سلسة وبديهية لتطبيق ZAHRA PEINTURE، ولماذا هذا مهم لنجاح المشروع',
      date: '20 مارس 2026',
      readTime: '8 دقائق',
      category: 'تجربة المستخدم'
    },
    {
      id: 'article-3',
      title: 'التحول الرقمي للمشاريع الصغيرة: قصة نجاحنا',
      excerpt: 'من خدمة تقليدية إلى منصة رقمية متكاملة - كيف ساعدت Hoska Dev في التحول الرقمي لمشروعنا',
      date: '25 مارس 2026',
      readTime: '12 دقيقة',
      category: 'التحول الرقمي'
    }
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation */}
      <nav className="sticky top-0 z-20 glass-card border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link to="/">
            <img src={logo} alt="ZAHRA PEINTURE" className="h-12 w-auto" />
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/#services" className="text-[#F5F5F0]/80 hover:text-[#06B6D4] transition-colors">الخدمات</Link>
            <Link to="/#testimonials" className="text-[#F5F5F0]/80 hover:text-[#06B6D4] transition-colors">الآراء</Link>
            <Link to="/blog" className="text-[#06B6D4] font-bold">المدونة</Link>
            <Link to="/#contact" className="text-[#F5F5F0]/80 hover:text-[#06B6D4] transition-colors">تواصل معنا</Link>
            <Link to="/app" className="btn-primary text-white px-6 py-3 rounded-xl font-bold">
              تجربة التطبيق
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-6 text-center">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Tajawal' }}>
            مدونة ZAHRA PEINTURE
          </h1>
          <p className="text-xl text-[#F5F5F0]/70 leading-relaxed">
            مقالات تقنية عن رحلتنا الرقمية مع <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#06B6D4] hover:text-[#06B6D4]/80 font-bold">Hoska Dev</a>
          </p>
        </motion.div>
      </section>

      {/* Articles Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.div
                key={article.id}
                className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#06B6D4]/50 transition-all group"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="h-56 bg-gradient-to-br from-[#06B6D4]/20 to-[#06B6D4]/5 flex items-center justify-center group-hover:from-[#06B6D4]/30 group-hover:to-[#06B6D4]/10 transition-all">
                  <svg className="w-20 h-20 text-[#06B6D4]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <div className="p-6">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#06B6D4]/20 text-[#06B6D4] text-sm font-medium mb-4">
                    {article.category}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-[#F5F5F0]/60 mb-3">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4 leading-snug" style={{ fontFamily: 'Tajawal' }}>
                    {article.title}
                  </h2>
                  <p className="text-[#F5F5F0]/70 mb-6 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <Link 
                    to={`/blog/${article.id}`}
                    className="inline-flex items-center gap-2 text-[#06B6D4] hover:text-[#06B6D4]/80 font-bold transition-colors group"
                  >
                    اقرأ المقال الكامل
                    <svg className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="glass-card rounded-3xl p-12 text-center border border-[#06B6D4]/30"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>
              هل تبحث عن شريك تقني موثوق؟
            </h2>
            <p className="text-xl text-[#F5F5F0]/70 mb-8">
              تواصل مع <span className="text-[#06B6D4] font-bold">Hoska Dev</span> لتحويل فكرتك إلى تطبيق ناجح
            </p>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block btn-primary text-white px-10 py-5 rounded-xl font-bold text-lg"
            >
              زيارة موقع Hoska Dev
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#F5F5F0]/60">
            © 2026 ZAHRA PEINTURE. جميع الحقوق محفوظة. | تطوير بواسطة{' '}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#06B6D4] hover:text-[#06B6D4]/80"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
