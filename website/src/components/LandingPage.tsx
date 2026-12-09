import { motion } from 'motion/react';
import { Link } from 'react-router';
import logo from 'figma:asset/713e10d579f66f57491ba40e5f98bb31b50ee294.png';

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="غسيل السيارات بالبخار"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E1A]/90 via-[#0A0E1A]/80 to-[#0A0E1A]"></div>
        </div>

        {/* Floating Steam Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="steam-particle absolute w-32 h-32 rounded-full bg-white/5 blur-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: '-150px',
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 z-20 glass-card border-b border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
            <img src={logo} alt="ZAHRA PEINTURE" className="h-12 w-auto" />
            <div className="flex items-center gap-6">
              <a href="#services" className="text-[#F5F5F0]/80 hover:text-[#06B6D4] transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-[#F5F5F0]/80 hover:text-[#06B6D4] transition-colors">الآراء</a>
              <a href="#blog" className="text-[#F5F5F0]/80 hover:text-[#06B6D4] transition-colors">المدونة</a>
              <a href="#contact" className="text-[#F5F5F0]/80 hover:text-[#06B6D4] transition-colors">تواصل معنا</a>
              <Link to="/app" className="btn-primary text-white px-6 py-3 rounded-xl font-bold">
                تجربة التطبيق
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Tajawal' }}>
              ZAHRA PEINTURE
            </h1>
            <p className="text-2xl md:text-3xl text-[#06B6D4] mb-4">
              غسيل السيارات بالبخار المتنقل
            </p>
            <p className="text-xl text-[#F5F5F0]/80 mb-12 leading-relaxed max-w-2xl mx-auto">
              نقدم لك خدمة غسيل احترافية بالبخار في موقعك. نظافة عميقة، فخامة، وراحة لا مثيل لها
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#download" className="btn-primary text-white px-10 py-5 rounded-xl font-bold text-lg">
                حمّل التطبيق الآن
              </a>
              <Link to="/app" className="glass-card border border-[#06B6D4] text-[#06B6D4] px-10 py-5 rounded-xl font-bold text-lg hover:bg-[#06B6D4]/10 transition-colors">
                جرّب النسخة التجريبية
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>
              خدماتنا المتميزة
            </h2>
            <p className="text-xl text-[#F5F5F0]/70">
              نوفر لك أفضل خدمات العناية بالسيارات باستخدام تقنية البخار الحديثة
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'غسيل خارجي بالبخار',
                price: '150 ريال',
                description: 'تنظيف شامل للهيكل الخارجي بالبخار عالي الضغط، يزيل الأوساخ والشوائب دون خدش الطلاء',
                features: ['تنظيف الهيكل الخارجي', 'تلميع الإطارات', 'تنظيف الزجاج', 'مدة الخدمة: 30 دقيقة']
              },
              {
                title: 'غسيل داخلي بالبخار',
                price: '200 ريال',
                description: 'تعقيم وتنظيف عميق للمقصورة الداخلية، يقضي على البكتيريا والروائح الكريهة',
                features: ['تنظيف المقاعد', 'تعقيم الأسطح', 'تنظيف السجاد', 'مدة الخدمة: 45 دقيقة']
              },
              {
                title: 'تلميع السيارة بالكامل',
                price: '350 ريال',
                description: 'خدمة شاملة تجمع بين الغسيل الخارجي والداخلي مع التلميع والحماية',
                features: ['غسيل خارجي وداخلي', 'تلميع احترافي', 'حماية الطلاء', 'مدة الخدمة: 90 دقيقة']
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="glass-card rounded-3xl p-8 border border-white/10 hover:border-[#06B6D4]/50 transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Tajawal' }}>
                  {service.title}
                </h3>
                <p className="text-3xl text-[#06B6D4] font-bold mb-4">{service.price}</p>
                <p className="text-[#F5F5F0]/70 mb-6">{service.description}</p>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-[#06B6D4] mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-[#F5F5F0]/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/app" className="block w-full btn-primary text-white py-4 rounded-xl font-bold text-center">
                  احجز الآن
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>
              آراء عملائنا
            </h2>
            <p className="text-xl text-[#F5F5F0]/70">
              ثقة عملائنا هي أكبر مكافأة لنا
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'محمد العتيبي',
                role: 'صاحب شركة',
                rating: 5,
                comment: 'خدمة ممتازة واحترافية عالية! سيارتي أصبحت كالجديدة تماماً. التطبيق سهل الاستخدام والفريق محترف جداً.'
              },
              {
                name: 'سارة الأحمدي',
                role: 'مهندسة',
                rating: 5,
                comment: 'أفضل خدمة غسيل جربتها! البخار ينظف بعمق دون أي مواد كيماوية ضارة. أنصح بها بشدة لكل من يهتم بسيارته.'
              },
              {
                name: 'خالد السالم',
                role: 'رجل أعمال',
                rating: 5,
                comment: 'الخدمة المتنقلة وفرت علي الكثير من الوقت. الفريق ملتزم بالمواعيد والجودة ممتازة. شكراً ZAHRA PEINTURE!'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="glass-card rounded-3xl p-8 border border-white/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#06B6D4]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#F5F5F0]/80 mb-6 leading-relaxed">{testimonial.comment}</p>
                <div>
                  <p className="font-bold text-lg">{testimonial.name}</p>
                  <p className="text-[#F5F5F0]/60 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section id="download" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="glass-card rounded-3xl p-12 text-center border border-[#06B6D4]/30"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Tajawal' }}>
              حمّل التطبيق الآن
            </h2>
            <p className="text-xl text-[#F5F5F0]/70 mb-10">
              احجز خدماتك بكل سهولة من هاتفك المحمول
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              <a href="#" className="flex items-center gap-4 glass-card border border-white/20 px-8 py-4 rounded-2xl hover:border-[#06B6D4]/50 transition-all group">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-right">
                  <p className="text-xs text-[#F5F5F0]/60">التحميل من</p>
                  <p className="font-bold text-lg">App Store</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-4 glass-card border border-white/20 px-8 py-4 rounded-2xl hover:border-[#06B6D4]/50 transition-all group">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="text-right">
                  <p className="text-xs text-[#F5F5F0]/60">التحميل من</p>
                  <p className="font-bold text-lg">Google Play</p>
                </div>
              </a>
            </div>
            <p className="text-[#F5F5F0]/60">أو جرّب النسخة التجريبية مباشرة من المتصفح</p>
            <Link to="/app" className="inline-block mt-4 text-[#06B6D4] hover:text-[#06B6D4]/80 font-bold">
              اضغط هنا للتجربة →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>
              مدونتنا
            </h2>
            <p className="text-xl text-[#F5F5F0]/70">
              مقالات تقنية عن رحلتنا الرقمية مع Hoska Dev
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {[
              {
                id: 'article-1',
                title: 'كيف بنينا تطبيق ZAHRA PEINTURE مع Hoska Dev',
                excerpt: 'رحلة تطوير تطبيق موبايل متنقل احترافي من الفكرة إلى التنفيذ، وكيف ساعدتنا Hoska Dev في تحويل رؤيتنا إلى واقع',
                date: '15 مارس 2026',
                readTime: '10 دقائق'
              },
              {
                id: 'article-2',
                title: 'أهمية تجربة المستخدم في تطبيقات الخدمات المتنقلة',
                excerpt: 'كيف صممت Hoska Dev تجربة مستخدم سلسة وبديهية لتطبيق ZAHRA PEINTURE، ولماذا هذا مهم لنجاح المشروع',
                date: '20 مارس 2026',
                readTime: '8 دقائق'
              },
              {
                id: 'article-3',
                title: 'التحول الرقمي للمشاريع الصغيرة: قصة نجاحنا',
                excerpt: 'من خدمة تقليدية إلى منصة رقمية متكاملة - كيف ساعدت Hoska Dev في التحول الرقمي لمشروعنا',
                date: '25 مارس 2026',
                readTime: '12 دقيقة'
              }
            ].map((article, index) => (
              <motion.div
                key={index}
                className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#06B6D4]/50 transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="h-48 bg-gradient-to-br from-[#06B6D4]/20 to-[#06B6D4]/5 flex items-center justify-center">
                  <svg className="w-16 h-16 text-[#06B6D4]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-[#F5F5F0]/60 mb-3">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Tajawal' }}>
                    {article.title}
                  </h3>
                  <p className="text-[#F5F5F0]/70 mb-6 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <Link 
                    to={`/blog/${article.id}`}
                    className="inline-flex items-center gap-2 text-[#06B6D4] hover:text-[#06B6D4]/80 font-bold transition-colors"
                  >
                    اقرأ المزيد
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/blog" className="inline-block btn-primary text-white px-10 py-4 rounded-xl font-bold">
              عرض جميع المقالات
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>
              تواصل معنا
            </h2>
            <p className="text-xl text-[#F5F5F0]/70">
              نسعد بالرد على استفساراتك
            </p>
          </motion.div>

          <motion.div
            className="glass-card rounded-3xl p-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">الاسم</label>
                  <input
                    type="text"
                    className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                    placeholder="أدخل اسمك"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">رقم الهاتف</label>
                  <input
                    type="tel"
                    className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                    placeholder="+966 50 123 4567"
                    required
                    dir="ltr"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">البريد الإلكتروني</label>
                <input
                  type="email"
                  className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                  placeholder="example@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">الرسالة</label>
                <textarea
                  rows={6}
                  className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0] resize-none"
                  placeholder="اكتب رسالتك هنا..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full btn-primary text-white py-5 rounded-xl font-bold text-lg"
              >
                إرسال الرسالة
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#06B6D4]/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">الهاتف</h3>
              <p className="text-[#F5F5F0]/70" dir="ltr">+966 50 123 4567</p>
            </div>
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#06B6D4]/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-[#06B6D4]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <h3 className="font-bold mb-2">واتساب</h3>
              <p className="text-[#F5F5F0]/70">تواصل مباشر</p>
            </div>
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#06B6D4]/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">الموقع</h3>
              <p className="text-[#F5F5F0]/70">الرياض، السعودية</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <img src={logo} alt="ZAHRA PEINTURE" className="h-12 w-auto mb-4" />
              <p className="text-[#F5F5F0]/60 leading-relaxed">
                خدمة غسيل السيارات بالبخار المتنقل الأولى في المملكة
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors">الخدمات</a></li>
                <li><a href="#testimonials" className="text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors">آراء العملاء</a></li>
                <li><Link to="/blog" className="text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors">المدونة</Link></li>
                <li><a href="#contact" className="text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors">تواصل معنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">التطبيق</h4>
              <ul className="space-y-2">
                <li><Link to="/app" className="text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors">النسخة التجريبية</Link></li>
                <li><a href="#" className="text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors">App Store</a></li>
                <li><a href="#" className="text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors">Google Play</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">شريكنا التقني</h4>
              <p className="text-[#F5F5F0]/60 mb-2">تطوير وتصميم بواسطة:</p>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#06B6D4] hover:text-[#06B6D4]/80 font-bold transition-colors text-lg"
              >
                Hoska Dev
              </a>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center">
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
        </div>
      </footer>
    </div>
  );
}
