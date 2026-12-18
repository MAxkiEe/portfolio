const PROFILE = {
  name: "นายฐาปนพงศ์ วงศ์ธรรม",
  latinName: "Thapanaphong Wongtham",
  nickname: "Makkie",
  role: "Full-Stack Web Developer",
  specialty: "Enterprise Systems • Laravel • React • Microservices",
  location: "วานรนิวาส สกลนคร 47120",
  address: "36 m.14 Wanoniwat Sakonnakon 47120",
  availability: "พร้อมรับงานพัฒนาระบบและปรึกษาโครงการ",
  email: "makkiicc1999@gmail.com",
  phone: "092-705-7547",
  line: "",
  bio: "สนใจเทคโนโลยีและการเขียนโปรแกรมอย่างมาก แม้เป็นคนเงียบและรอบคอบ แต่มุ่งมั่นเรียนรู้ พัฒนาทักษะอย่างต่อเนื่อง ทำงานได้อย่างน่าเชื่อถือ ปรับตัวเข้ากับสภาพแวดล้อมการทำงานได้ดี และมีเป้าหมายในการเป็นโปรแกรมเมอร์ที่มีความสามารถ ผลงานหลักคือระบบ inventory, chemical tracking, workflow approval และเว็บแอปองค์กรด้วย React และ Laravel",
  mission: "เปลี่ยนกระบวนการทำงานที่ซับซ้อนให้เป็นระบบดิจิทัลที่วัดผลได้ ใช้งานง่าย และต่อยอดได้ในระยะยาว",
  portrait: "assets/profile.webp",
  canva: "https://www.canva.com/design/DAE8kWoBDkE/vVEi-wU88tC6DsTWmUu2Ug/view",
  github: "https://github.com/MAxkiEe",
  githubLabel: "MAxkiEe (MAKKIE)",
  organizationLogo: "assets/isanpalm-logo.png",
  stats: [
    { value: 13, suffix: "+", label: "โปรเจกต์หลัก" },
    { value: 40, suffix: "+", label: "โมดูลธุรกิจ" },
    { value: 6, suffix: "+", label: "โดเมนองค์กร" },
    { value: 3, suffix: " ชั้น", label: "Frontend • API • Data" }
  ],
  education: [
    {
      level: "High School",
      school: "Mattayomwanonniwat School"
    },
    {
      level: "University of Phayao",
      school: "Computer Engineering"
    }
  ],
  highlights: [
    "พัฒนา Daily Chemical Usage Tracking System พร้อมรายงาน กราฟ และ Excel export",
    "พัฒนา IT/Enterprise Inventory ด้วย approval workflow, stock reservation, return และ PDF document",
    "ออกแบบ SSO, Permission และ Audit Trail สำหรับระบบองค์กร",
    "พัฒนา Laravel API และ React/Inertia Frontend ครบ end-to-end",
    "สร้างระบบ workflow, approval, inventory, reporting และ dashboard",
    "เชื่อมโยงข้อมูลหลายบริการผ่าน API Gateway และ service contract"
  ]
};

const PROJECTS = [
  {
    id: "integrated-platform",
    title: "Integrated Business Operations Platform",
    shortTitle: "Business Platform",
    subtitle: "แพลตฟอร์มรวมระบบงานองค์กรแบบ modular",
    category: "enterprise",
    year: "2026",
    status: "Production-ready structure",
    image: "assets/project-hr-center.webp",
    accent: "#4f7cff",
    featured: true,
    description: "ระบบรวมศูนย์งานองค์กรที่ครอบคลุม HR, การเงิน, คลังสินค้า, การจัดซื้อ, เคมีภัณฑ์, รถยนต์, CCTV, ชุมชน และรายงานภาพรวม ออกแบบเป็นโมดูลที่แยก responsibility ชัดเจนและขยายต่อได้",
    features: [
      "โครงสร้างโมดูล ACC, AGR, CCTV, GHG, HRE, IT, MAR, Memo, Production และ Purchase",
      "Dashboard, workflow, approval, notification และ export รายงาน",
      "แยก API, permission, route module และหน้า React ตามโดเมนธุรกิจ",
      "รองรับข้อมูลพนักงาน รถยนต์ สินค้า เคมีภัณฑ์ อุปกรณ์ และเอกสาร"
    ],
    tech: ["Laravel 12", "React", "Inertia", "TypeScript", "Tailwind CSS", "Leaflet", "DomPDF", "Telegram Bot"],
    impact: "ลดการกระจายของข้อมูลและวางรากฐานระบบองค์กรแบบหลายโมดูลในแพลตฟอร์มเดียว"
  },
  {
    id: "central-auth",
    title: "MainCore Central Auth & Microservices",
    shortTitle: "Central Auth",
    subtitle: "SSO, API Gateway และ service contract สำหรับระบบองค์กร",
    category: "platform",
    year: "2026",
    status: "Core infrastructure",
    accent: "#8b5cf6",
    featured: true,
    description: "สถาปัตยกรรมยืนยันตัวตนกลางที่ประกอบด้วย MainCore API Gateway, AuthService และ React Portal พร้อม shared authentication packages เพื่อให้ business services เชื่อมต่อด้วยมาตรฐานเดียวกัน",
    features: [
      "HttpOnly cookie, CSRF protection, token introspection และ permission contract",
      "แยก service ตามพอร์ตและ responsibility เช่น MainCore, AuthService, FrontendApp",
      "Internal service key และ client app code สำหรับ service-to-service communication",
      "เอกสาร security checklist, permission naming และ migration guide"
    ],
    tech: ["Laravel", "React", "Vite", "SSO", "API Gateway", "RBAC", "CSRF", "Microservices"],
    impact: "สร้างมาตรฐานกลางให้ทุกระบบใช้ authentication และ authorization ร่วมกันอย่างปลอดภัย"
  },
  {
    id: "hr-center",
    title: "HR-CENTER 4.0",
    shortTitle: "HR Center",
    subtitle: "ระบบบริหารทรัพยากรบุคคลและสิทธิ์การใช้งาน",
    category: "enterprise",
    year: "2026",
    status: "Operational modules",
    image: "assets/project-hr-center.webp",
    accent: "#2563eb",
    featured: true,
    description: "ระบบ HR สำหรับจัดการพนักงาน เวลาทำงาน การลา โอที ฝึกอบรม ตารางสอน และสิทธิ์การเข้าถึงเมนูแบบละเอียด พร้อม dashboard และ mobile home สำหรับผู้ใช้ปลายทาง",
    features: [
      "จัดการ roles และ granular permission ตามเมนู/กระบวนการ",
      "Attendance device, daily summary, work shift และ overtime",
      "ทะเบียนพนักงาน ตำแหน่ง การฝึกอบรม และกิจกรรม",
      "หน้าจอสิทธิ์การใช้งานแบบเลือกกลุ่มผู้ใช้และบันทึกสิทธิ์รวม"
    ],
    tech: ["Laravel", "React", "Inertia", "SQL Server", "Tailwind CSS", "RBAC", "Reporting"],
    impact: "ช่วยให้ฝ่ายบุคคลควบคุมข้อมูลพนักงาน การลงเวลา และสิทธิ์ระบบจากศูนย์กลาง"
  },
  {
    id: "it-asset",
    title: "ITE Asset & Support Governance",
    shortTitle: "IT Asset",
    subtitle: "ทะเบียนทรัพย์สิน IT, งานซ่อม, monitoring และ audit",
    category: "enterprise",
    year: "2026",
    status: "Advanced workflow",
    accent: "#0ea5e9",
    description: "ระบบบริหารทรัพย์สิน IT แบบครบวงจร ตั้งแต่ทะเบียนอุปกรณ์ การเบิกจ่าย การอนุมัติ การตรวจสอบ backup เครือข่าย CCTV endpoint metrics และ support ticket",
    features: [
      "Asset lifecycle, component, license, location, transaction และ status history",
      "Endpoint metrics, network metrics, security snapshot และ service status",
      "Approval request, audit log, file access grant และ export job",
      "หน้า inventory, support, monitoring, CCTV และ governance"
    ],
    tech: ["Laravel", "React", "PowerShell Agent", "Endpoint Monitoring", "Audit Log", "Approval Flow"],
    impact: "เพิ่มการมองเห็นสินทรัพย์และสถานะอุปกรณ์ พร้อมหลักฐานตรวจสอบย้อนหลัง"
  },
  {
    id: "maintenance",
    title: "ProjectMaintenance",
    shortTitle: "Maintenance",
    subtitle: "ระบบบำรุงรักษาและจัดการงานซ่อมในองค์กร",
    category: "operations",
    year: "2026",
    status: "Business service",
    accent: "#f97316",
    description: "Business service สำหรับงานบำรุงรักษา อุปกรณ์ และคำขอซ่อม เชื่อมกับ central authentication และออกแบบ API สำหรับการใช้งานภายในระบบนิเวศเดียวกัน",
    features: [
      "ทะเบียน equipment, repair request และ work-management reports",
      "SSO login/logout ผ่าน AuthService พร้อม callback flow",
      "Internal API และ permission prefix สำหรับการเชื่อม MainCore",
      "แบบฟอร์ม maintenance/repair และเอกสาร phase reports"
    ],
    tech: ["Laravel", "React", "SSO", "REST API", "Auth Introspection", "Workflow"],
    impact: "ทำให้การแจ้งซ่อมและติดตามงานบำรุงรักษาเป็นระบบ ตรวจสอบสถานะได้ และเชื่อมสิทธิ์กลาง"
  },
  {
    id: "qmr-ghg",
    title: "QMR GHG & Quiz Platform",
    shortTitle: "GHG + Quiz",
    subtitle: "คาร์บอนฟุตพรินต์ องค์กร และ gamified learning",
    category: "sustainability",
    year: "2026",
    status: "Modular system",
    accent: "#10b981",
    description: "ระบบบันทึกและคำนวณก๊าซเรือนกระจกจากแหล่งปล่อย ค่าไฟ เชื้อเพลิง และยานพาหนะ พร้อมหลักฐาน verification checklist และระบบ quiz/leaderboard สำหรับกิจกรรมภายใน",
    features: [
      "GHG source, fuel/electricity transaction, emission factor และ calculation result",
      "Evidence file และ verification checklist สำหรับการตรวจสอบ",
      "Quiz event, question, session, player answer และ leaderboard",
      "เชื่อม SSO และ permission ผ่าน MainCore ecosystem"
    ],
    tech: ["Laravel", "React", "GHG Protocol", "DomPDF", "Gamification", "SSO"],
    impact: "สนับสนุนการเก็บข้อมูลสิ่งแวดล้อมและสื่อสารความรู้ผ่านกิจกรรม interactive"
  },
  {
    id: "agr",
    title: "AGR Oil Palm Management",
    shortTitle: "AGR Palm",
    subtitle: "ระบบจัดการสวนปาล์ม สายพันธุ์ ลูกค้า และปฏิบัติการแปลง",
    category: "agriculture",
    year: "2026",
    status: "Workflow prototype",
    image: "assets/project-agr.webp",
    accent: "#84cc16",
    description: "ระบบสำหรับธุรกิจปาล์มน้ำมัน ครอบคลุมสถานที่เก็บต้นปาล์ม สายพันธุ์ การย้ายพื้นที่ ลูกค้า เกษตรกร แปลงพืช ปฏิบัติการ คลังทรัพยากร และรายงานภาพรวม",
    features: [
      "Palm locations, plant varieties และ palm transfers พร้อม stock/capacity logic",
      "ทะเบียนลูกค้า เกษตรกร แปลงพืช และปฏิบัติการแปลง",
      "Mock workflow สำหรับออกแบบ process ก่อนเชื่อมฐานข้อมูลจริง",
      "SSO, double-submit CSRF และ granular permission รูปแบบ agr.module.action"
    ],
    tech: ["Laravel", "React", "Vite", "localStorage mock", "SSO", "CSRF", "Agriculture Workflow"],
    impact: "วางโครงงานเกษตรที่ต่อยอดจาก prototype สู่ระบบจริงได้อย่างเป็นระบบ"
  },
  {
    id: "sakon6",
    title: "Sakon6 Community & Commerce",
    shortTitle: "Sakon6",
    subtitle: "ระบบข้อมูลชุมชน อีคอมเมิร์ซ และบริการประชาชน",
    category: "commerce",
    year: "2026",
    status: "Full business suite",
    image: "assets/project-community.webp",
    accent: "#eab308",
    description: "ระบบบริหารจัดการข้อมูลสำหรับสกลนคร เขต 6 รวมเนื้อหา ข่าวสาร การติดต่อ ร้องเรียนชุมชน อีคอมเมิร์ซ การชำระเงิน สต็อกน้ำดื่ม ทีมงาน และ security monitoring",
    features: [
      "Community reports, assignment, status log, reply และ LINE webhook",
      "Products, orders, payments, stock allocation และ water inventory",
      "Content, training, contact subjects, personnel และ expense categories",
      "Visitor logs, blocked IP, admin logs และ audit trail"
    ],
    tech: ["Laravel 12", "React 18", "SQLite", "LINE Webhook", "Sanctum", "Spatie Permission", "DomPDF"],
    impact: "รวมบริการชุมชนและธุรกิจไว้ในระบบเดียว พร้อมมาตรฐานความปลอดภัยและ audit"
  },
  {
    id: "phetkasem",
    title: "Phetkasem Organization Platform",
    shortTitle: "Phetkasem",
    subtitle: "เว็บองค์กร อีคอมเมิร์ซ และกิจกรรมภายใน",
    category: "commerce",
    year: "2026",
    status: "Operational modules",
    image: "assets/project-phetkasem.webp",
    accent: "#ef4444",
    description: "แพลตฟอร์มองค์กรที่รวมหน้าเว็บสาธารณะ ระบบสินค้า คำสั่งซื้อ การชำระเงิน พนักงาน กิจกรรม การฝึกอบรม และระบบความปลอดภัยสำหรับผู้ดูแล",
    features: [
      "Product catalog, orders, order items, payments และ transaction tracking",
      "Training, activities, employees และ contact messages",
      "User profile, roles, permissions และ security controls",
      "Blocked IP, visitor tracking และ admin dashboard"
    ],
    tech: ["Laravel", "React", "Payment Workflow", "RBAC", "Security Monitoring", "Content Management"],
    impact: "ช่วยให้องค์กรมีช่องทางดิจิทัลสำหรับข้อมูล ข่าวสาร และธุรกรรมในระบบเดียว"
  },
  {
    id: "repair-service",
    title: "RepairService",
    shortTitle: "Repair Service",
    subtitle: "ระบบแจ้งซ่อมและติดตามสถานะอุปกรณ์",
    category: "operations",
    year: "2026",
    status: "Focused service",
    accent: "#f59e0b",
    description: "ระบบแจ้งซ่อมที่เน้นความเรียบง่ายและใช้งานเร็ว สำหรับบันทึกคำขอซ่อม ติดตามอุปกรณ์ สถานะงาน และ dashboard สำหรับทีมปฏิบัติการ",
    features: [
      "Repair request CRUD และ status tracking",
      "Equipment pages และ dashboard สำหรับภาพรวมงาน",
      "Authentication, user profile และ settings",
      "แบบฟอร์ม maintenance/repair พร้อมใช้งานจริง"
    ],
    tech: ["Laravel", "React", "Inertia", "Sanctum", "JWT", "Tailwind CSS"],
    impact: "ลดขั้นตอนการแจ้งซ่อมแบบกระดาษและทำให้ทีมงานเห็นสถานะงานชัดเจน"
  },
  {
    id: "finance",
    title: "Personal Finance System",
    shortTitle: "Finance System",
    subtitle: "ระบบบริหารการเงินส่วนบุคคลและธุรกิจขนาดเล็ก",
    category: "finance",
    year: "2026",
    status: "Feature-rich app",
    accent: "#22c55e",
    description: "ระบบการเงินที่จัดการบัญชี รายรับรายจ่าย งบประมาณ เป้าหมาย รายการประจำ รายงาน สิทธิ์ผู้ใช้ และข้อมูลบริษัท พร้อมหน้า landing และ dashboard",
    features: [
      "Accounts, transactions, categories, budgets และ goals",
      "Recurring transactions และ notification",
      "Reports, company profile, role management และ user management",
      "Landing, features, about, register และ login pages"
    ],
    tech: ["Laravel", "React", "Inertia", "Cashier", "Sanctum", "Spatie Permission", "Tailwind CSS"],
    impact: "สาธิตความสามารถด้านระบบการเงิน รายงาน และสิทธิ์ผู้ใช้แบบครบวงจร"
  },
  {
    id: "product-port",
    title: "Product-Port Commerce",
    shortTitle: "Product Port",
    subtitle: "ระบบร้านค้าออนไลน์พร้อม payment และ security",
    category: "commerce",
    year: "2026",
    status: "Commerce foundation",
    accent: "#6366f1",
    description: "ระบบอีคอมเมิร์ซสำหรับจัดการสินค้า คำสั่งซื้อ การชำระเงิน และผู้ใช้ พร้อมการเชื่อม Omise และระบบติดตามความปลอดภัย",
    features: [
      "Products, orders, order items และ payment lifecycle",
      "Omise payment controller และ payment notes",
      "User profile, roles, permissions และ dashboard",
      "Visitor log, blocked IP และ security controller"
    ],
    tech: ["Laravel", "Omise", "Payment Gateway", "RBAC", "Security Monitoring", "Vite"],
    impact: "เป็นฐานระบบขายของออนไลน์ที่ขยายต่อและปรับธีมได้"
  },
  {
    id: "product-redyellow",
    title: "Product-Port RedYellow",
    shortTitle: "RedYellow",
    subtitle: "เวอร์ชันทดลอง visual identity โทนแดง-เหลือง",
    category: "commerce",
    year: "2026",
    status: "Design variant",
    accent: "#dc2626",
    description: "เวอร์ชันปรับแต่งทิศทางภาพลักษณ์ของ Product-Port โดยใช้โทนสีแดง-เหลืองเพื่อทดสอบ mood, brand perception และความชัดเจนของการนำเสนอสินค้า",
    features: [
      "ใช้ core commerce เดียวกับ Product-Port",
      "ทดลอง color direction, component contrast และ visual hierarchy",
      "เหมาะสำหรับเปรียบเทียบ user experience หลายธีม",
      "แสดงความสามารถในการปรับ design system ให้เข้ากับแบรนด์"
    ],
    tech: ["Laravel", "UI Design", "Design System", "A/B Theme", "E-commerce"],
    impact: "แสดงการทำงานด้าน visual exploration และการปรับระบบให้รองรับหลายแบรนด์"
  },
  {
    id: "legacy-maincore",
    title: "Big-Project Microservices Baseline",
    shortTitle: "Legacy Baseline",
    subtitle: "รากฐานทดลอง microservices และ AI service",
    category: "platform",
    year: "2025-2026",
    status: "Architecture iteration",
    accent: "#64748b",
    description: "โปรเจกต์ต้นแบบสำหรับ microservices management platform ที่พัฒนาเป็น MainCore, AuthService, AiService, ContentService, ExpenseService และ frontend demo ก่อนปรับโครงเป็น BigProject R01",
    features: [
      "ทดลองแยกบริการ Auth, Content, Expense, AI และ Core",
      "สคริปต์ start services และ service orchestration",
      "เอกสาร system guide และ audit report",
      "เป็นฐานความรู้สำหรับสถาปัตยกรรม production รุ่นถัดไป"
    ],
    tech: ["Laravel", "React", "Microservices", "AI Service", "API Gateway", "Service Orchestration"],
    impact: "สะท้อนกระบวนการ iterate architecture จาก prototype สู่ระบบที่มีมาตรฐานชัดเจน"
  }
];

const SKILLS = [
  {
    group: "Backend & Architecture",
    items: ["Laravel 11/12", "PHP 8.2+", "REST API", "Microservices", "API Gateway", "SSO", "RBAC", "Audit Trail", "Queue", "Service Contracts"]
  },
  {
    group: "Frontend & UX",
    items: ["React", "Inertia.js", "TypeScript", "Vite", "Tailwind CSS", "Responsive Design", "Dashboard UX", "Design Systems", "Accessibility"]
  },
  {
    group: "Data & Integration",
    items: ["SQL Server", "MySQL", "SQLite", "Database Design", "Migration", "Excel/PDF Export", "LINE Webhook", "Telegram Bot", "Payment Gateway", "PowerShell Agent"]
  },
  {
    group: "Business Domains",
    items: ["HR & Attendance", "IT Asset", "Maintenance", "E-commerce", "GHG / Net Zero", "Agriculture", "Community Platform", "Finance", "Approval Workflow"]
  }
];

const TIMELINE = [
  {
    period: "ระยะเริ่มต้น",
    title: "สร้างฐาน Laravel + React",
    text: "พัฒนาเว็บแอปแบบ full-stack ทั้ง storefront, repair, finance และระบบภายใน พร้อมฝึกออกแบบ database และ authentication"
  },
  {
    period: "ระยะขยายระบบ",
    title: "สร้างโมดูลธุรกิจจริงหลายโดเมน",
    text: "ขยายเป็น HR, IT Asset, Maintenance, Commerce, Community และ Agriculture โดยเน้น workflow, approval, dashboard และ reporting"
  },
  {
    period: "ระยะมาตรฐานองค์กร",
    title: "Central Auth และ Microservices",
    text: "ออกแบบ SSO, permission contract, internal service key, CSRF, introspection และเอกสารมาตรฐานสำหรับ service ใหม่"
  },
  {
    period: "เป้าหมายถัดไป",
    title: "Production hardening และ measurable impact",
    text: "เสริม monitoring, automated testing, deployment pipeline, performance และเอกสาร operational runbook ให้พร้อมใช้งานจริงระดับองค์กร"
  }
];

const CONTACT_NOTE = "ติดต่อได้โดยตรงผ่านอีเมลหรือโทรศัพท์ หากต้องการเพิ่ม LINE ID สามารถแก้ไขได้ในไฟล์ data.js";
