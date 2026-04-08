// 语言切换功能
function switchLanguage(lang) {
    // 存储当前语言偏好
    localStorage.setItem('language', lang);
    
    // 切换语言链接状态
    document.querySelectorAll('.language-switch a').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`.language-switch a[data-lang="${lang}"]`).classList.add('active');
    
    // 切换页面内容
    updatePageContent(lang);
    
    // 切换SEO meta标签
    updateMetaTags(lang);
}

// 更新SEO meta标签
function updateMetaTags(lang) {
    if (lang === 'zh') {
        document.title = '中国气流纺原棉粗纱厂家｜10/16/21 支劳保手套纱｜源头纱线工厂';
        document.querySelector('meta[name="description"]').content = '专业纱线源头工厂，主营气流纺原棉粗纱，生产 10 支、16 支、21 支纯棉纱，适用于劳保手套、帆布等面料，可供应再生棉、TC 纱，支持小批量试单，产能稳定可验厂。';
        document.querySelector('meta[name="keywords"]').content = '纱线厂，原棉粗纱，气流纺，气流纺纱，OE 纱，纯棉纱，再生棉纱，TC 纱，劳保手套纱，帆布纱，源头工厂，小批量试单';
    } else {
        document.title = 'China Open End Cotton Yarn Factory | Raw Cotton Roving for Work Gloves & Canvas';
        document.querySelector('meta[name="description"]').content = 'We are a direct manufacturer of raw cotton roving and open end yarn. Mainly supply 10s,16s,21s cotton yarn for work gloves,canvas and fabrics.We also provide recycled cotton yarn & TC yarn with small MOQ.';
        document.querySelector('meta[name="keywords"]').content = 'cotton yarn factory, raw cotton roving, open end yarn, OE yarn, work glove yarn, canvas yarn, recycled cotton yarn, TC yarn, yarn manufacturer, direct factory';
    }
}

// 更新页面内容
function updatePageContent(lang) {
    const translations = {
        'zh': {
            'nav-home': '首页',
            'nav-about': '关于我们',
            'nav-products': '产品中心',
            'nav-capacity': '工厂实力',
            'nav-contact': '联系我们',
            'banner-title': '本地纱线生产专家',
            'banner-subtitle': '专业生产原棉粗纱、纯棉纱、涤棉纱、色纺纱等多种纱线产品',
            'banner-btn': '了解更多',
            'products-title': '核心产品',
            'products-subtitle': '我们提供多种高品质纱线产品，满足不同客户的需求',
            'product1-title': '原棉粗纱',
            'product1-desc': '精选优质原棉精制粗纱，纱线条干均匀，强力稳定，吸湿透气。适用于劳保手套、帆布、家纺等纺织制品，品质可靠，适配各类面料织造需求。',
            'product2-title': '涤棉纱',
            'product2-desc': '涤棉混纺，具有良好的耐磨性和抗皱性，性价比高',
            'product3-title': '色纺纱',
            'product3-desc': '纺前染色，色彩鲜艳，色牢度高，减少后续染色工序',
            'product4-title': '纯棉纱',
            'product4-desc': '采用优质棉花，纱线均匀，强度高，适用于高端纺织品。我们的纯棉纱具有良好的吸湿性和透气性，是制作高品质服装和家居纺织品的理想选择。',
            'advantages-title': '工厂优势',
            'advantages-subtitle': '我们拥有先进的生产设备和专业的技术团队，确保产品质量',
            'advantage1-title': '先进设备',
            'advantage1-desc': '引进国际先进纺纱设备，提高生产效率和产品质量',
            'advantage2-title': '专业团队',
            'advantage2-desc': '拥有多年经验的技术人员和管理团队，确保生产过程的专业性',
            'advantage3-title': '质量控制',
            'advantage3-desc': '严格的质量检测体系，确保每批产品都符合国家标准',
            'advantage4-title': '快速交货',
            'advantage4-desc': '充足的生产能力和合理的生产计划，确保按时交货',
            'capacity-title': '生产能力',
            'capacity-subtitle': '我们拥有强大的生产能力，能够满足客户的大批量订单需求',
            'capacity-text': '<h3 style="text-align: center; font-family: \'Microsoft YaHei\', Arial, sans-serif; font-weight: bold; margin-bottom: 1.5rem;">【源头工厂】专业纺纱设备</h3><p style="margin-bottom: 1.5rem; line-height: 1.6;">专注5-32支原棉粗纱、再生棉、涤棉混纺生产，可小批量定制！</p><div style="margin-bottom: 1rem; line-height: 1.6;"><strong>优势：</strong>灵活排产，小订单也能快速交付，适合样品单、补单需求；</div><div style="margin-bottom: 1rem; line-height: 1.6;"><strong>品质：</strong>稳定工艺，原棉材质，毛羽均匀，适合劳保手套、家纺、工业面料等；</div><div style="line-height: 1.6;"><strong>服务：</strong>支持按需调整支数、混纺比例，可提供样品试样。</div>',
            'about-title': '关于我们',
            'about-subtitle': '我们是一家专业的本地纱线生产厂家，致力于为客户提供高品质的纱线产品',
            'about-text': '我们是一家专业从事纱线生产的企业。经过多年的发展，我们已经成为本地知名的纱线生产厂家，拥有先进的生产设备和专业的技术团队。我们始终坚持以质量为核心，以客户需求为导向，不断提高产品质量和服务水平。',
            'workshop-title': '生产车间',
            'workshop-subtitle': '气流纺现代化的生产车间，确保产品质量和生产效率',
            'certificates-title': '资质证书',
            'certificates-subtitle': '我们拥有多项资质证书，证明我们的产品质量和企业实力',
            'contact-title': '联系我们',
            'contact-subtitle': '如果您对我们的产品感兴趣，欢迎随时联系我们',
            'contact-info': '联系信息',
            'contact-phone': '电话：18554683027; 15589970317; 15865366820',
            'contact-email': '邮箱：935380355@qq.com',
            'contact-address': '地址：中国山东省潍坊市昌邑县',
            'form-title': '留言表单',
            'form-name': '姓名',
            'form-email': '邮箱',
            'form-message': '留言内容',
            'form-submit': '提交',
            'footer-about': '关于我们',
            'footer-products': '产品中心',
            'footer-contact': '联系我们',
            'footer-copyright': '© 2026 本地纱线生产厂. 保留所有权利.'
        },
        'en': {
            'nav-home': 'Home',
            'nav-about': 'About Us',
            'nav-products': 'Products',
            'nav-capacity': 'Factory Capacity',
            'nav-contact': 'Contact Us',
            'banner-title': 'Local Yarn Production Expert',
            'banner-subtitle': 'Specializing in raw cotton roving, pure cotton yarn, polyester-cotton yarn, colored yarn and other yarn products',
            'banner-btn': 'Learn More',
            'products-title': 'Core Products',
            'products-subtitle': 'We provide a variety of high-quality yarn products to meet different customer needs',
            'product1-title': 'Raw Cotton Roving',
            'product1-desc': 'Selected high-quality raw cotton refined roving, uniform yarn evenness, stable strength, moisture absorption and breathability. Suitable for labor protection gloves, canvas, home textiles and other textile products, reliable quality, suitable for various fabric weaving needs.',
            'product2-title': 'Polyester-Cotton Yarn',
            'product2-desc': 'Polyester-cotton blend, with good wear resistance and wrinkle resistance, high cost performance',
            'product3-title': 'Colored Yarn',
            'product3-desc': 'Pre-spinning dyeing, bright colors, high color fastness, reducing subsequent dyeing processes',
            'product4-title': 'Pure Cotton Yarn',
            'product4-desc': 'Made from high-quality cotton, uniform yarn, high strength, suitable for high-end textiles. Our pure cotton yarn has good moisture absorption and breathability, making it an ideal choice for making high-quality clothing and home textiles.',
            'advantages-title': 'Factory Advantages',
            'advantages-subtitle': 'We have advanced production equipment and professional technical team to ensure product quality',
            'advantage1-title': 'Advanced Equipment',
            'advantage1-desc': 'Introducing international advanced spinning equipment to improve production efficiency and product quality',
            'advantage2-title': 'Professional Team',
            'advantage2-desc': 'With many years of experience in technical personnel and management team, ensuring the professionalism of the production process',
            'advantage3-title': 'Quality Control',
            'advantage3-desc': 'Strict quality inspection system to ensure that each batch of products meets national standards',
            'advantage4-title': 'Fast Delivery',
            'advantage4-desc': 'Sufficient production capacity and reasonable production planning to ensure on-time delivery',
            'capacity-title': 'Production Capacity',
            'capacity-subtitle': 'We have strong production capacity and can meet customers\' large orders',
            'capacity-text': '<h3 style="text-align: center; font-family: Arial, sans-serif; font-weight: bold; margin-bottom: 1.5rem;">[Original Factory] Professional Spinning Equipment</h3><p style="margin-bottom: 1.5rem; line-height: 1.6;">Specialized in the production of 5-32 count raw cotton coarse yarn, recycled cotton yarn, and polyester-cotton (TC/CVC) blended yarns, with small-batch customization available!</p><div style="margin-bottom: 1rem; line-height: 1.6;"><strong>Advantages:</strong> Flexible production scheduling enables quick delivery for small orders, perfectly suited for sample orders and replenishment orders.</div><div style="margin-bottom: 1rem; line-height: 1.6;"><strong>Quality:</strong> Stable production processes, 100% raw cotton material, and uniform hairiness, ideal for safety gloves, home textiles, industrial fabrics, and more.</div><div style="line-height: 1.6;"><strong>Service:</strong> Support for custom adjustments of yarn count and blending ratios, with sample testing and trial production provided upon request.</div>',
            'about-title': 'About Us',
            'about-subtitle': 'We are a professional local yarn manufacturer dedicated to providing high-quality yarn products for customers',
            'about-text': 'Founded in 2005, we are a professional enterprise engaged in yarn production. After years of development, we have become a well-known local yarn manufacturer with advanced production equipment and professional technical team. We always adhere to quality as the core, customer demand-oriented, and constantly improve product quality and service level.',
            'workshop-title': 'Production Workshop',
            'workshop-subtitle': 'Air-jet spinning modern production workshop to ensure product quality and production efficiency',
            'certificates-title': 'Certificates',
            'certificates-subtitle': 'We have multiple qualification certificates to prove our product quality and enterprise strength',
            'contact-title': 'Contact Us',
            'contact-subtitle': 'If you are interested in our products, please feel free to contact us',
            'contact-info': 'Contact Information',
            'contact-phone': 'Phone: 18554683027; 15589970317; 15865366820',
            'contact-email': 'Email: 935380355@qq.com',
            'contact-address': 'Address: Changyi County, Weifang City, Shandong Province, China',
            'form-title': 'Message Form',
            'form-name': 'Name',
            'form-email': 'Email',
            'form-message': 'Message Content',
            'form-submit': 'Submit',
            'footer-about': 'About Us',
            'footer-products': 'Products',
            'footer-contact': 'Contact Us',
            'footer-copyright': '© 2026 Local Yarn Factory. All rights reserved.'
        }
    };
    
    // 更新页面元素内容
    Object.keys(translations[lang]).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            if (key === 'capacity-text') {
                element.innerHTML = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
}

// 轮播功能
let currentSlide = 0;
const slides = document.querySelectorAll('.banner-slide');

function showSlide(index) {
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// 自动轮播
setInterval(nextSlide, 5000);

// 页面加载时初始化
window.addEventListener('DOMContentLoaded', function() {
    // 初始化语言
    const savedLang = localStorage.getItem('language') || 'zh';
    switchLanguage(savedLang);
    
    // 初始化轮播
    showSlide(currentSlide);
    
    // 表单提交处理
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Message sent successfully! We will contact you soon.');
            this.reset();
        });
    }
});