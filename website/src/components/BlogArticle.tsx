import { motion } from 'motion/react';
import { Link, useParams } from 'react-router';
import { articles } from '../data/articles';
import logo from 'figma:asset/713e10d579f66f57491ba40e5f98bb31b50ee294.png';

export function BlogArticle() {
  const { articleId } = useParams();
  const article = articleId ? articles[articleId] : null;

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-[#06B6D4] hover:text-[#06B6D4]/80">
            العودة للمدونة
          </Link>
        </div>
      </div>
    );
  }

  // تحويل المحتوى من Markdown إلى HTML بسيط
  const formatContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        // Headers
        if (line.startsWith('## ')) {
          return `<h2 key="${index}" class="text-3xl font-bold mb-6 mt-12" style="font-family: Tajawal">${line.replace('## ', '')}</h2>`;
        }
        if (line.startsWith('### ')) {
          return `<h3 key="${index}" class="text-2xl font-bold mb-4 mt-8" style="font-family: Tajawal">${line.replace('### ', '')}</h3>`;
        }
        
        // Bold text
        if (line.includes('**')) {
          line = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-[#06B6D4]">$1</strong>');
        }
        
        // Links
        if (line.includes('[') && line.includes('](')) {
          line = line.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#06B6D4] hover:text-[#06B6D4]/80 font-bold underline">$1</a>');
        }
        
        // Horizontal rule
        if (line.trim() === '---') {
          return `<hr key="${index}" class="border-t border-white/20 my-10" />`;
        }
        
        // Empty lines
        if (line.trim() === '') {
          return '';
        }
        
        // Regular paragraphs
        return `<p key="${index}" class="text-[#F5F5F0]/80 leading-relaxed mb-6">${line}</p>`;
      })
      .join('');
  };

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

      {/* Article Header */}
      <section className="py-16 px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/blog" className="inline-flex items-center gap-2 text-[#06B6D4] hover:text-[#06B6D4]/80 mb-8 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              العودة للمدونة
            </Link>

            <div className="inline-block px-4 py-2 rounded-full bg-[#06B6D4]/20 text-[#06B6D4] text-sm font-medium mb-6">
              {article.category}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Tajawal' }}>
              {article.title}
            </h1>

            <div className="flex items-center gap-6 text-[#F5F5F0]/60 mb-8">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{article.readTime}</span>
              </div>
            </div>

            <p className="text-xl text-[#F5F5F0]/70 leading-relaxed">
              {article.excerpt}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 px-6">
        <motion.div
          className="max-w-4xl mx-auto prose prose-invert prose-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div 
            className="article-content"
            dangerouslySetInnerHTML={{ __html: formatContent(article.content) }}
          />
        </motion.div>
      </article>

      {/* Share Section */}
      <section className="py-12 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>
              شارك هذا المقال
            </h3>
            <div className="flex justify-center gap-4">
              <a 
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[#06B6D4]/20 hover:bg-[#06B6D4]/30 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a 
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[#06B6D4]/20 hover:bg-[#06B6D4]/30 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href={`https://wa.me/?text=${encodeURIComponent(article.title + ' ' + window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[#06B6D4]/20 hover:bg-[#06B6D4]/30 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold mb-10 text-center" style={{ fontFamily: 'Tajawal' }}>
            مقالات ذات صلة
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.values(articles)
              .filter(a => a.id !== article.id)
              .slice(0, 2)
              .map((relatedArticle, index) => (
                <motion.div
                  key={relatedArticle.id}
                  className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#06B6D4]/50 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="h-48 bg-gradient-to-br from-[#06B6D4]/20 to-[#06B6D4]/5 flex items-center justify-center">
                    <svg className="w-16 h-16 text-[#06B6D4]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 rounded-full bg-[#06B6D4]/20 text-[#06B6D4] text-sm font-medium mb-3">
                      {relatedArticle.category}
                    </div>
                    <h4 className="text-xl font-bold mb-3" style={{ fontFamily: 'Tajawal' }}>
                      {relatedArticle.title}
                    </h4>
                    <p className="text-[#F5F5F0]/70 mb-4 leading-relaxed">
                      {relatedArticle.excerpt}
                    </p>
                    <Link 
                      to={`/blog/${relatedArticle.id}`}
                      className="inline-flex items-center gap-2 text-[#06B6D4] hover:text-[#06B6D4]/80 font-bold transition-colors"
                    >
                      اقرأ المقال
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              مستعد لتحويل فكرتك إلى واقع؟
            </h2>
            <p className="text-xl text-[#F5F5F0]/70 mb-8">
              تواصل مع <span className="text-[#06B6D4] font-bold">Hoska Dev</span> اليوم واحصل على استشارة مجانية
            </p>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block btn-primary text-white px-10 py-5 rounded-xl font-bold text-lg"
            >
              تواصل مع Hoska Dev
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
