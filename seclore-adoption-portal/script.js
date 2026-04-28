const menuButton = document.querySelector(".menu-button");
const primaryNav = document.querySelector("#primary-nav");
const searchInput = document.querySelector('input[type="search"]');
const languageSelect = document.querySelector(".language-select select");

const arabicText = new Map([
  ["Docs", "المستندات"],
  ["Go to Seclore", "الانتقال إلى Seclore"],
  ["Platform docs", "مستندات المنصة"],
  ["Support", "الدعم"],
  ["Language", "اللغة"],
  ["User Guide", "دليل المستخدم"],
  ["Discover", "اكتشاف"],
  ["Classify", "تصنيف"],
  ["Protect", "حماية"],
  ["Manage", "إدارة"],
  ["Track", "تتبع"],
  ["Admin Portal", "بوابة المسؤول"],
  ["Security Admin", "مسؤول الأمان"],
  ["Global Security Admin", "مسؤول الأمان العام"],
  ["System Admin", "مسؤول النظام"],
  ["External User Guide", "دليل المستخدم الخارجي"],
  ["Accessing protected files and emails on", "الوصول إلى الملفات ورسائل البريد الإلكتروني المحمية على"],
  ["Browser", "المتصفح"],
  ["Windows", "ويندوز"],
  ["Mac", "ماك"],
  ["Android", "أندرويد"],
  ["iOS", "آي أو إس"],
  ["Seclore DAC", "Seclore DAC"],
  ["Users", "المستخدمون"],
  ["Classifying files and emails on Windows", "تصنيف الملفات ورسائل البريد الإلكتروني على ويندوز"],
  ["Classifying files and emails on Mac", "تصنيف الملفات ورسائل البريد الإلكتروني على ماك"],
  ["Admins", "المسؤولون"],
  ["Creating a label", "إنشاء تسمية"],
  ["Creating Content Policies", "إنشاء سياسات المحتوى"],
  ["Creating Publishing Policies", "إنشاء سياسات النشر"],
  ["Creating a sublabel", "إنشاء تسمية فرعية"],
  ["Creating Exceptions", "إنشاء استثناءات"],
  ["Viewing Classification Activities", "عرض أنشطة التصنيف"],
  ["Custom Integration", "التكامل المخصص"],
  ["APIs", "واجهات API"],
  ["SDKs", "حزم SDK"],
  ["DLPs", "أنظمة DLP"],
  ["Supported Environments", "البيئات المدعومة"],
  ["Release Notes", "ملاحظات الإصدار"],
  ["Seclore Adoption Portal", "بوابة اعتماد Seclore"],
  [
    "Learn how different components of Seclore work. This portal helps you use Seclore while you protect and/or classify your digital assets. It also helps you learn how to interact with protected and/or classified digital assets.",
    "تعرّف على كيفية عمل المكونات المختلفة في Seclore. تساعدك هذه البوابة على استخدام Seclore أثناء حماية أصولك الرقمية و/أو تصنيفها. كما تساعدك على تعلّم كيفية التعامل مع الأصول الرقمية المحمية و/أو المصنفة."
  ],
  ["Install Seclore", "تثبيت Seclore"],
  ["Contact Support", "التواصل مع الدعم"],
  ["Popular Articles", "المقالات الشائعة"],
  ["Protecting files on Windows", "حماية الملفات على ويندوز"],
  ["Apply Seclore protection from Windows file workflows", "طبّق حماية Seclore من خلال سير عمل الملفات على ويندوز"],
  ["Creating Classification Labels", "إنشاء تسميات التصنيف"],
  ["Create labels for classifying sensitive digital assets", "أنشئ تسميات لتصنيف الأصول الرقمية الحساسة"],
  ["Seclore for Neutral CAD files", "Seclore لملفات CAD المحايدة"],
  ["Protect neutral CAD formats across engineering workflows", "احمِ صيغ CAD المحايدة ضمن سير العمل الهندسي"],
  ["Seclore Power BI Dashboards", "لوحات معلومات Seclore Power BI"],
  ["Learn how Seclore works with Power BI dashboard access", "تعرّف على كيفية عمل Seclore مع الوصول إلى لوحات Power BI"],
  ["Creating Protection Policies", "إنشاء سياسات الحماية"],
  ["Define who can access protected content and how", "حدد من يمكنه الوصول إلى المحتوى المحمي وكيفية الوصول إليه"],
  ["Accessing Protected files (without Seclore agent)", "الوصول إلى الملفات المحمية (بدون عميل Seclore)"],
  ["Open protected files when the Seclore agent is not installed", "افتح الملفات المحمية عند عدم تثبيت عميل Seclore"],
  ["Search documentation", "البحث في المستندات"],
  ["Seclore Users", "مستخدمو Seclore"],
  ["Are you a Seclore user? Check out these resources to get started.", "هل أنت من مستخدمي Seclore؟ اطلع على هذه الموارد للبدء."],
  ["Seclore Classification", "تصنيف Seclore"],
  ["Classify digital assets using labels and data context", "صنّف الأصول الرقمية باستخدام التسميات وسياق البيانات"],
  ["Protecting files and emails", "حماية الملفات ورسائل البريد الإلكتروني"],
  ["Apply persistent protection to files and messages", "طبّق حماية مستمرة على الملفات والرسائل"],
  ["Use Seclore with neutral CAD file workflows", "استخدم Seclore مع سير عمل ملفات CAD المحايدة"],
  ["Accessing protected files and emails", "الوصول إلى الملفات ورسائل البريد الإلكتروني المحمية"],
  ["Open protected content across supported devices", "افتح المحتوى المحمي عبر الأجهزة المدعومة"],
  ["Managing protected files and emails", "إدارة الملفات ورسائل البريد الإلكتروني المحمية"],
  ["Change access, revoke permissions, and manage usage", "غيّر الوصول واسحب الأذونات وأدر الاستخدام"],
  ["Seclore for M365", "Seclore لـ M365"],
  ["Work with protected content across Microsoft 365", "اعمل مع المحتوى المحمي عبر Microsoft 365"],
  ["Administrators", "المسؤولون"],
  ["Find the resources you need to deploy Seclore, connect your systems, and manage data protection.", "اعثر على الموارد التي تحتاجها لنشر Seclore وربط أنظمتك وإدارة حماية البيانات."],
  ["Security Administrator", "مسؤول الأمان"],
  ["Manage security policies, users, and protection settings", "أدر سياسات الأمان والمستخدمين وإعدادات الحماية"],
  ["Global Security Administrator", "مسؤول الأمان العام"],
  ["Configure organization-wide governance and controls", "قم بتهيئة الحوكمة والضوابط على مستوى المؤسسة"],
  ["System Administrator", "مسؤول النظام"],
  ["Manage system configuration, integrations, and services", "أدر تهيئة النظام والتكاملات والخدمات"],
  ["Risk and Analytics Dashboard", "لوحة المخاطر والتحليلات"],
  ["Review protection activity, risk signals, and usage insights", "راجع أنشطة الحماية وإشارات المخاطر ورؤى الاستخدام"],
  ["Other Solutions", "حلول أخرى"],
  ["Explore additional Seclore solutions for automated protection, portals, and classification ecosystems.", "استكشف حلول Seclore الإضافية للحماية الآلية والبوابات ومنظومات التصنيف."],
  ["Seclore Hot Folders", "مجلدات Seclore الساخنة"],
  ["Automate protection by dropping files into configured folders", "أتمت الحماية عبر وضع الملفات في مجلدات مهيأة"],
  ["Seclore Data Protection Portal", "بوابة حماية البيانات من Seclore"],
  ["Use the portal to protect and manage sensitive content", "استخدم البوابة لحماية المحتوى الحساس وإدارته"],
  ["Seclore for Boldon James", "Seclore لـ Boldon James"],
  ["Connect Seclore protection with Boldon James classification", "اربط حماية Seclore بتصنيف Boldon James"],
  ["Developers", "المطورون"],
  ["Build protection directly into your enterprise workflows", "ادمج الحماية مباشرة في سير عمل مؤسستك"],
  ["Explore platform documentation, API reference, and integration guides for automating secure data access.", "استكشف مستندات المنصة ومرجع واجهات API وأدلة التكامل لأتمتة الوصول الآمن إلى البيانات."],
  ["Platform Documentation", "مستندات المنصة"],
  ["API Reference", "مرجع API"],
  ["Integration Guides", "أدلة التكامل"],
  ["Seclore Docs", "مستندات Seclore"],
  ["Persistent data protection", "حماية مستمرة للبيانات"]
]);

const englishText = new Map(Array.from(arabicText, ([english, arabic]) => [arabic, english]));

function translateTextNodes(root, dictionary) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (node.parentElement?.closest("script, style, svg, select")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    const current = node.nodeValue.trim();
    const translated = dictionary.get(current);
    if (translated) {
      node.nodeValue = node.nodeValue.replace(current, translated);
    }
  });
}

function setLanguage(language) {
  const isArabic = language === "ar";
  document.documentElement.lang = isArabic ? "ar" : "en";
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.dir = isArabic ? "rtl" : "ltr";
  translateTextNodes(document.body, isArabic ? arabicText : englishText);
  if (searchInput) {
    searchInput.placeholder = isArabic ? "البحث في المستندات" : "Search documentation";
  }
  localStorage.setItem("seclore-language", language);
}

menuButton?.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("keydown", (event) => {
  const isTyping = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName || "");

  if (event.key === "/" && !isTyping) {
    event.preventDefault();
    searchInput?.focus();
  }
});

languageSelect?.addEventListener("change", (event) => {
  setLanguage(event.target.value);
});

const savedLanguage = localStorage.getItem("seclore-language") || "en";
if (languageSelect) languageSelect.value = savedLanguage;
setLanguage(savedLanguage);
