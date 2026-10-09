/**
 * Service catalogue. Every service page is generated from this file.
 *
 * - Text fields are localised: { en, ar }.
 * - `icon` must be a key of the icon map in `components/service-icon.tsx`.
 * - Do NOT add prices, government fees or processing times here. They change often;
 *   the site tells visitors to contact the office for current fees instead.
 */

export type Locale = "en" | "ar";
export type Localized = Record<Locale, string>;

export type ServiceIconName =
  | "building"
  | "briefcase"
  | "idCard"
  | "landmark"
  | "keyboard"
  | "languages"
  | "stamp"
  | "receipt"
  | "calculator"
  | "scale"
  | "shield";

export type ServiceFaq = { q: Localized; a: Localized };
export type ServiceStep = { title: Localized; description: Localized };

export type Service = {
  slug: string;
  icon: ServiceIconName;
  title: Localized;
  shortDescription: Localized;
  fullDescription: Localized;
  /** Local SEO keyword phrase, e.g. "business setup" → "business setup in Dubai" */
  keyword: Localized;
  subServices: Localized[];
  requiredDocuments: Localized[];
  process: ServiceStep[];
  faqs: ServiceFaq[];
  related: string[];
};

const L = (en: string, ar: string): Localized => ({ en, ar });

export const services: Service[] = [
  {
    slug: "business-setup",
    icon: "building",
    title: L("Business Setup", "تأسيس الشركات"),
    keyword: L("business setup", "تأسيس شركات"),
    shortDescription: L(
      "Mainland and free zone company formation, trade licence issue and renewal, and business activity selection.",
      "تأسيس الشركات في البر الرئيسي والمناطق الحرة، وإصدار وتجديد الرخص التجارية، واختيار النشاط التجاري.",
    ),
    fullDescription: L(
      "Starting a company in the UAE involves several authorities, approvals and documents. Our business setup team guides you from choosing the right legal structure and jurisdiction to receiving your trade licence. We help you compare mainland and free zone options, select the correct business activities, reserve your trade name, prepare the paperwork and follow up with the relevant authorities. We also handle licence renewals and amendments so your business stays compliant.",
      "يتطلب تأسيس شركة في الإمارات التعامل مع عدة جهات وموافقات ومستندات. يرشدك فريقنا بدءاً من اختيار الشكل القانوني والجهة المناسبة وحتى استلام الرخصة التجارية. نساعدك على المقارنة بين البر الرئيسي والمناطق الحرة، واختيار الأنشطة التجارية الصحيحة، وحجز الاسم التجاري، وتجهيز المستندات، ومتابعة الجهات المختصة. كما نتولى تجديد الرخص وتعديلها لتبقى شركتك ملتزمة بالأنظمة.",
    ),
    subServices: [
      L("Mainland company formation", "تأسيس الشركات في البر الرئيسي"),
      L("Free zone company formation", "تأسيس الشركات في المناطق الحرة"),
      L("Trade licence issue", "إصدار الرخصة التجارية"),
      L("Trade licence renewal & amendment", "تجديد وتعديل الرخصة التجارية"),
      L("Business activity selection", "اختيار النشاط التجاري"),
      L("Trade name reservation & initial approval", "حجز الاسم التجاري والموافقة المبدئية"),
    ],
    requiredDocuments: [
      L("Passport copies of all shareholders", "نسخ جوازات سفر جميع الشركاء"),
      L("Passport-size photographs", "صور شخصية بمقاس جواز السفر"),
      L(
        "UAE visa / Emirates ID copy (if resident)",
        "نسخة التأشيرة / الهوية الإماراتية (للمقيمين)",
      ),
      L("Proposed trade names (3 options)", "الأسماء التجارية المقترحة (3 خيارات)"),
      L("Tenancy contract / Ejari (for mainland)", "عقد الإيجار / إيجاري (للبر الرئيسي)"),
    ],
    process: [
      {
        title: L("Consultation", "الاستشارة"),
        description: L(
          "We understand your business plan and recommend the right jurisdiction and activities.",
          "نتعرف على خطة عملك ونوصي بالجهة والأنشطة المناسبة.",
        ),
      },
      {
        title: L("Name & initial approval", "الاسم والموافقة المبدئية"),
        description: L(
          "We reserve your trade name and apply for initial approval.",
          "نحجز الاسم التجاري ونقدم طلب الموافقة المبدئية.",
        ),
      },
      {
        title: L("Documents & submission", "المستندات والتقديم"),
        description: L(
          "We prepare the required documents and submit them to the authority.",
          "نجهز المستندات المطلوبة ونقدمها إلى الجهة المختصة.",
        ),
      },
      {
        title: L("Licence issued", "إصدار الرخصة"),
        description: L(
          "You receive your trade licence and we guide you on next steps such as visas.",
          "تستلم رخصتك التجارية ونرشدك للخطوات التالية مثل التأشيرات.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Should I choose mainland or free zone?", "هل أختار البر الرئيسي أم المنطقة الحرة؟"),
        a: L(
          "It depends on where you plan to trade, your activities and office needs. We explain the differences and recommend the best fit during a free consultation.",
          "يعتمد ذلك على مكان ممارسة نشاطك والأنشطة واحتياجات المكتب. نوضح لك الفروقات ونوصي بالأنسب خلال استشارة مجانية.",
        ),
      },
      {
        q: L("How much does company formation cost?", "كم تبلغ تكلفة تأسيس الشركة؟"),
        a: L(
          "Costs depend on jurisdiction, activities and visa requirements, and government fees change from time to time. Contact us for current fees and a clear quotation.",
          "تعتمد التكلفة على الجهة والأنشطة ومتطلبات التأشيرات، كما أن الرسوم الحكومية تتغير من وقت لآخر. تواصل معنا لمعرفة الرسوم الحالية والحصول على عرض سعر واضح.",
        ),
      },
      {
        q: L("Can you renew my existing trade licence?", "هل يمكنكم تجديد رخصتي التجارية الحالية؟"),
        a: L(
          "Yes. We handle renewals and amendments such as adding activities or changing shareholders.",
          "نعم. نتولى التجديد والتعديلات مثل إضافة أنشطة أو تغيير الشركاء.",
        ),
      },
    ],
    related: ["pro-services", "labour-immigration", "tax-consultancy"],
  },
  {
    slug: "pro-services",
    icon: "briefcase",
    title: L("P.R.O Services", "خدمات المندوب (P.R.O)"),
    keyword: L("PRO services", "خدمات المندوب"),
    shortDescription: L(
      "Government liaison, approvals and document submission handled by an experienced PRO team.",
      "التعامل مع الجهات الحكومية والموافقات وتقديم المستندات عبر فريق مندوبين ذو خبرة.",
    ),
    fullDescription: L(
      "Our Public Relations Officers (PROs) act on your behalf with government departments so you can focus on running your business. We prepare and submit applications, collect approvals, follow up on pending files and keep you informed at every step. Whether you need a one-off transaction or ongoing PRO support for your company, we save you time and repeated visits to government offices.",
      "يتعامل مندوبو العلاقات العامة لدينا مع الجهات الحكومية نيابة عنك لتتفرغ لإدارة أعمالك. نجهز الطلبات ونقدمها، ونستلم الموافقات، ونتابع الملفات المعلقة، ونبقيك على اطلاع في كل خطوة. سواء احتجت إلى معاملة واحدة أو دعم مستمر لشركتك، نوفر عليك الوقت وتكرار زيارة الدوائر الحكومية.",
    ),
    subServices: [
      L("Government department liaison", "التنسيق مع الدوائر الحكومية"),
      L("Application preparation & submission", "تجهيز الطلبات وتقديمها"),
      L("Approvals and NOC follow-up", "متابعة الموافقات وشهادات عدم الممانعة"),
      L("Company document collection & delivery", "استلام وتسليم مستندات الشركة"),
      L("Monthly / annual PRO packages", "باقات مندوب شهرية / سنوية"),
    ],
    requiredDocuments: [
      L("Trade licence copy", "نسخة الرخصة التجارية"),
      L("Establishment / immigration card copy", "نسخة بطاقة المنشأة / الهجرة"),
      L("Authorisation letter (if required)", "خطاب تفويض (عند الحاجة)"),
      L("Documents related to the specific transaction", "المستندات الخاصة بالمعاملة المطلوبة"),
    ],
    process: [
      {
        title: L("Tell us what you need", "أخبرنا بما تحتاجه"),
        description: L(
          "Share the transaction details by phone, WhatsApp or at our office.",
          "شارك تفاصيل المعاملة عبر الهاتف أو واتساب أو في مكتبنا.",
        ),
      },
      {
        title: L("Document check", "مراجعة المستندات"),
        description: L(
          "We review your documents and confirm what is still needed.",
          "نراجع مستنداتك ونؤكد ما ينقص منها.",
        ),
      },
      {
        title: L("Submission & follow-up", "التقديم والمتابعة"),
        description: L(
          "Our PRO submits the file and follows up with the department.",
          "يقدم المندوب الملف ويتابعه مع الجهة المختصة.",
        ),
      },
      {
        title: L("Completion", "الإنجاز"),
        description: L(
          "You receive the approval or document and a status update.",
          "تستلم الموافقة أو المستند مع تحديث بالحالة.",
        ),
      },
    ],
    faqs: [
      {
        q: L(
          "Do I need to visit government offices myself?",
          "هل أحتاج لزيارة الدوائر الحكومية بنفسي؟",
        ),
        a: L(
          "In most cases no. Our PRO handles the visits. Some transactions, such as biometrics or medical tests, require you to attend in person and we will tell you in advance.",
          "في أغلب الحالات لا. يتولى المندوب الزيارات. بعض المعاملات مثل البصمة أو الفحص الطبي تتطلب حضورك شخصياً وسنخبرك بذلك مسبقاً.",
        ),
      },
      {
        q: L(
          "Do you offer ongoing PRO support for companies?",
          "هل تقدمون دعم مندوب مستمر للشركات؟",
        ),
        a: L(
          "Yes. We offer flexible packages for companies that need regular PRO work. Contact us for a quotation.",
          "نعم. نقدم باقات مرنة للشركات التي تحتاج إلى أعمال مندوب بشكل منتظم. تواصل معنا للحصول على عرض سعر.",
        ),
      },
      {
        q: L("How will I know the status of my file?", "كيف أعرف حالة ملفي؟"),
        a: L(
          "We update you by phone or WhatsApp at each key step until the transaction is complete.",
          "نبلغك بالتحديثات عبر الهاتف أو واتساب في كل مرحلة رئيسية حتى إنجاز المعاملة.",
        ),
      },
    ],
    related: ["business-setup", "labour-immigration", "typing-documents-clearing"],
  },
  {
    slug: "labour-immigration",
    icon: "idCard",
    title: L("Labour & Immigration Services", "خدمات العمل والإقامة"),
    keyword: L("visa services", "خدمات التأشيرات"),
    shortDescription: L(
      "Work permits, employment and residence visas, renewals, cancellations, family visas and Emirates ID.",
      "تصاريح العمل وتأشيرات العمل والإقامة والتجديد والإلغاء وتأشيرات العائلة والهوية الإماراتية.",
    ),
    fullDescription: L(
      "Visa and labour procedures involve multiple steps across immigration, labour and Emirates ID authorities. We handle the full cycle for individuals and companies: work permits, employment visas, residence visa stamping, renewals, cancellations, family sponsorship and Emirates ID applications. We check your documents before submission to reduce the risk of rejections and delays, and we keep you updated throughout.",
      "تشمل إجراءات التأشيرات والعمل عدة خطوات لدى جهات الإقامة والعمل والهوية الإماراتية. نتولى الدورة الكاملة للأفراد والشركات: تصاريح العمل، وتأشيرات العمل، وختم الإقامة، والتجديد، والإلغاء، وكفالة العائلة، وطلبات الهوية الإماراتية. نراجع مستنداتك قبل التقديم لتقليل احتمالات الرفض والتأخير، ونبقيك على اطلاع طوال الوقت.",
    ),
    subServices: [
      L("Work permits / labour cards", "تصاريح العمل / بطاقات العمل"),
      L("Employment visas", "تأشيرات العمل"),
      L("Residence visa stamping", "ختم الإقامة"),
      L("Visa renewal", "تجديد التأشيرة"),
      L("Visa cancellation", "إلغاء التأشيرة"),
      L("Family visa sponsorship", "كفالة العائلة"),
      L("Emirates ID application & renewal", "طلب وتجديد الهوية الإماراتية"),
    ],
    requiredDocuments: [
      L("Passport copy (valid)", "نسخة جواز سفر ساري"),
      L("Passport-size photograph (white background)", "صورة شخصية بخلفية بيضاء"),
      L(
        "Current visa / Emirates ID copy (if applicable)",
        "نسخة التأشيرة / الهوية الحالية (إن وجدت)",
      ),
      L(
        "Employment contract or offer letter (for work visas)",
        "عقد العمل أو عرض العمل (لتأشيرات العمل)",
      ),
      L(
        "Attested marriage / birth certificates (for family visas)",
        "شهادات زواج / ميلاد مصدقة (لتأشيرات العائلة)",
      ),
      L("Tenancy contract / Ejari (for family visas)", "عقد الإيجار / إيجاري (لتأشيرات العائلة)"),
    ],
    process: [
      {
        title: L("Eligibility check", "التحقق من الأهلية"),
        description: L(
          "We confirm the visa type and the documents needed for your case.",
          "نحدد نوع التأشيرة والمستندات المطلوبة لحالتك.",
        ),
      },
      {
        title: L("Application", "تقديم الطلب"),
        description: L(
          "We type and submit the entry permit or work permit application.",
          "نطبع ونقدم طلب تصريح الدخول أو تصريح العمل.",
        ),
      },
      {
        title: L("Medical & biometrics", "الفحص الطبي والبصمة"),
        description: L(
          "We guide you on the medical test and Emirates ID biometrics appointments.",
          "نرشدك بخصوص مواعيد الفحص الطبي وبصمة الهوية الإماراتية.",
        ),
      },
      {
        title: L("Visa & Emirates ID", "التأشيرة والهوية"),
        description: L(
          "Your residence visa is issued and your Emirates ID is processed.",
          "تصدر تأشيرة الإقامة وتتم معالجة الهوية الإماراتية.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Can you sponsor my family?", "هل يمكنكم مساعدتي في كفالة عائلتي؟"),
        a: L(
          "We prepare and submit the family visa application on your behalf. Eligibility depends on your salary and accommodation as per current rules, which we check for you first.",
          "نجهز ونقدم طلب تأشيرة العائلة نيابة عنك. تعتمد الأهلية على الراتب والسكن حسب الأنظمة الحالية، ونتحقق منها لك أولاً.",
        ),
      },
      {
        q: L("How long does a visa take?", "كم تستغرق التأشيرة؟"),
        a: L(
          "Timelines depend on the visa type and authority processing. Contact us and we will give you an up-to-date estimate for your case.",
          "تعتمد المدة على نوع التأشيرة ومعالجة الجهة المختصة. تواصل معنا لنعطيك تقديراً محدثاً لحالتك.",
        ),
      },
      {
        q: L("Do you handle visa cancellations?", "هل تتولون إلغاء التأشيرات؟"),
        a: L(
          "Yes, for both employees and dependants, including the related labour cancellation.",
          "نعم، للموظفين والمعالين، بما في ذلك إلغاء العمل المرتبط بها.",
        ),
      },
    ],
    related: ["pro-services", "insurance-services", "attestation-services"],
  },
  {
    slug: "municipality-services",
    icon: "landmark",
    title: L("Municipality Services", "خدمات البلدية"),
    keyword: L("municipality services", "خدمات البلدية"),
    shortDescription: L(
      "Municipality permits, approvals and tenancy / Ejari-related paperwork.",
      "تصاريح وموافقات البلدية والمعاملات المتعلقة بعقود الإيجار وإيجاري.",
    ),
    fullDescription: L(
      "We help individuals and businesses with municipality-related transactions, including permits, approvals and tenancy paperwork. From preparing applications to registering tenancy contracts, we make sure your documents are complete and submitted correctly so you avoid unnecessary back-and-forth.",
      "نساعد الأفراد والشركات في المعاملات المتعلقة بالبلدية، بما في ذلك التصاريح والموافقات ومعاملات الإيجار. من تجهيز الطلبات إلى تسجيل عقود الإيجار، نتأكد من اكتمال مستنداتك وتقديمها بالشكل الصحيح لتجنب التأخير.",
    ),
    subServices: [
      L("Municipality permits & approvals", "تصاريح وموافقات البلدية"),
      L("Tenancy contract registration (Ejari-related)", "تسجيل عقود الإيجار (إيجاري)"),
      L("Tenancy renewal paperwork", "معاملات تجديد الإيجار"),
      L("Signboard and advertising permits", "تصاريح اللوحات والإعلانات"),
      L("Health & food-related permits support", "دعم التصاريح الصحية والغذائية"),
    ],
    requiredDocuments: [
      L("Tenancy contract", "عقد الإيجار"),
      L(
        "Title deed / landlord documents (as applicable)",
        "سند الملكية / مستندات المالك (حسب الحالة)",
      ),
      L("Tenant passport, visa & Emirates ID copies", "نسخ جواز وتأشيرة وهوية المستأجر"),
      L("Trade licence copy (for commercial units)", "نسخة الرخصة التجارية (للوحدات التجارية)"),
      L("Utility (DEWA or equivalent) details", "بيانات الكهرباء والماء (أو ما يعادلها)"),
    ],
    process: [
      {
        title: L("Requirement review", "مراجعة المتطلبات"),
        description: L(
          "We confirm which permit or registration you need.",
          "نحدد التصريح أو التسجيل الذي تحتاجه.",
        ),
      },
      {
        title: L("Document preparation", "تجهيز المستندات"),
        description: L(
          "We prepare forms and check all supporting documents.",
          "نجهز النماذج ونراجع جميع المستندات الداعمة.",
        ),
      },
      {
        title: L("Submission", "التقديم"),
        description: L(
          "We submit the application to the relevant authority.",
          "نقدم الطلب إلى الجهة المختصة.",
        ),
      },
      {
        title: L("Approval", "الموافقة"),
        description: L(
          "You receive the approved permit or registration certificate.",
          "تستلم التصريح أو شهادة التسجيل المعتمدة.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Can you register my tenancy contract?", "هل يمكنكم تسجيل عقد الإيجار؟"),
        a: L(
          "Yes. Bring your tenancy contract and ID documents and we will complete the registration for you.",
          "نعم. أحضر عقد الإيجار ومستندات الهوية وسنكمل التسجيل لك.",
        ),
      },
      {
        q: L("Do you handle commercial permits?", "هل تتولون التصاريح التجارية؟"),
        a: L(
          "We support common commercial municipality permits. Contact us with your requirement and we will confirm.",
          "ندعم تصاريح البلدية التجارية الشائعة. تواصل معنا بمتطلباتك وسنؤكد لك.",
        ),
      },
    ],
    related: ["business-setup", "typing-documents-clearing", "pro-services"],
  },
  {
    slug: "typing-documents-clearing",
    icon: "keyboard",
    title: L("Typing & Documents Clearing", "الطباعة وتخليص المعاملات"),
    keyword: L("typing centre", "مركز طباعة"),
    shortDescription: L(
      "Amer / Tasheel-style typing, government applications and accurate form filling.",
      "طباعة المعاملات على طريقة آمر وتسهيل، والطلبات الحكومية، وتعبئة النماذج بدقة.",
    ),
    fullDescription: L(
      "Our typing centre prepares government applications accurately and quickly. We type immigration, labour and other government forms, fill in online applications and make sure all details match your documents. Accurate typing reduces rejections and saves you time. Walk in, call or send your documents on WhatsApp to get started.",
      "يجهز مركز الطباعة لدينا الطلبات الحكومية بدقة وسرعة. نطبع نماذج الإقامة والعمل وغيرها من النماذج الحكومية، ونعبئ الطلبات الإلكترونية، ونتأكد من مطابقة جميع البيانات لمستنداتك. الطباعة الدقيقة تقلل الرفض وتوفر وقتك. تفضل بزيارتنا أو اتصل بنا أو أرسل مستنداتك عبر واتساب للبدء.",
    ),
    subServices: [
      L("Immigration application typing", "طباعة طلبات الإقامة"),
      L("Labour / MOHRE application typing", "طباعة طلبات العمل / وزارة الموارد البشرية"),
      L("Online government application filling", "تعبئة الطلبات الحكومية الإلكترونية"),
      L("General form filling", "تعبئة النماذج العامة"),
      L("Photocopy, scanning & printing", "التصوير والمسح الضوئي والطباعة"),
    ],
    requiredDocuments: [
      L("Passport copy", "نسخة جواز السفر"),
      L("Visa / Emirates ID copy", "نسخة التأشيرة / الهوية"),
      L("Passport-size photograph", "صورة شخصية"),
      L("Any documents specific to the application", "أي مستندات خاصة بالطلب"),
    ],
    process: [
      {
        title: L("Share documents", "شارك المستندات"),
        description: L(
          "Visit us or send your documents on WhatsApp.",
          "زرنا أو أرسل مستنداتك عبر واتساب.",
        ),
      },
      {
        title: L("Typing", "الطباعة"),
        description: L(
          "We type the application and double-check all details.",
          "نطبع الطلب ونراجع جميع البيانات مرتين.",
        ),
      },
      {
        title: L("Review & submit", "المراجعة والتقديم"),
        description: L(
          "You confirm the details and we submit the application.",
          "تؤكد البيانات ونقدم الطلب.",
        ),
      },
      {
        title: L("Receipt & tracking", "الإيصال والمتابعة"),
        description: L(
          "You receive the receipt and we help track the application.",
          "تستلم الإيصال ونساعدك في متابعة الطلب.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Can I send my documents on WhatsApp?", "هل يمكنني إرسال مستنداتي عبر واتساب؟"),
        a: L(
          "Yes. Send clear copies of your documents on WhatsApp and we will tell you what else is needed.",
          "نعم. أرسل نسخاً واضحة من مستنداتك عبر واتساب وسنخبرك بما ينقص.",
        ),
      },
      {
        q: L("What are your typing charges?", "ما هي رسوم الطباعة؟"),
        a: L(
          "Charges depend on the application type and include government fees where applicable. Contact us for current fees.",
          "تعتمد الرسوم على نوع الطلب وتشمل الرسوم الحكومية عند الاقتضاء. تواصل معنا لمعرفة الرسوم الحالية.",
        ),
      },
    ],
    related: ["labour-immigration", "translation-services", "pro-services"],
  },
  {
    slug: "translation-services",
    icon: "languages",
    title: L("Translation Services", "خدمات الترجمة"),
    keyword: L("legal translation", "ترجمة قانونية"),
    shortDescription: L(
      "Legal translation between Arabic and English, plus other languages, for official use.",
      "ترجمة قانونية بين العربية والإنجليزية ولغات أخرى للاستخدام الرسمي.",
    ),
    fullDescription: L(
      "We provide legal and general translation for documents used with UAE courts, ministries, embassies and companies. Translations between Arabic and English are prepared by qualified translators, and we can arrange other languages on request. Common documents include certificates, contracts, court documents, licences and personal records.",
      "نقدم الترجمة القانونية والعامة للمستندات المستخدمة لدى المحاكم والوزارات والسفارات والشركات في الإمارات. يتم إعداد الترجمة بين العربية والإنجليزية بواسطة مترجمين مؤهلين، ويمكننا توفير لغات أخرى عند الطلب. تشمل المستندات الشائعة الشهادات والعقود ومستندات المحاكم والرخص والسجلات الشخصية.",
    ),
    subServices: [
      L("Legal translation Arabic ↔ English", "ترجمة قانونية عربي ↔ إنجليزي"),
      L("Certificate translation (birth, marriage, degree)", "ترجمة الشهادات (ميلاد، زواج، مؤهل)"),
      L("Contract & agreement translation", "ترجمة العقود والاتفاقيات"),
      L("Court document translation", "ترجمة مستندات المحاكم"),
      L("Other languages on request", "لغات أخرى عند الطلب"),
    ],
    requiredDocuments: [
      L("Clear copy or original of the document", "نسخة واضحة أو أصل المستند"),
      L("Correct spelling of names (as per passport)", "التهجئة الصحيحة للأسماء (حسب الجواز)"),
      L("Target language and purpose of translation", "اللغة المطلوبة والغرض من الترجمة"),
    ],
    process: [
      {
        title: L("Send the document", "أرسل المستند"),
        description: L(
          "Share the document in person, by email or on WhatsApp.",
          "شارك المستند حضورياً أو بالبريد الإلكتروني أو واتساب.",
        ),
      },
      {
        title: L("Quotation", "عرض السعر"),
        description: L(
          "We confirm the quotation based on the document and language.",
          "نؤكد عرض السعر بناءً على المستند واللغة.",
        ),
      },
      {
        title: L("Translation", "الترجمة"),
        description: L(
          "A qualified translator prepares and reviews the translation.",
          "يعد مترجم مؤهل الترجمة ويراجعها.",
        ),
      },
      {
        title: L("Delivery", "التسليم"),
        description: L(
          "Collect the stamped translation or receive it digitally.",
          "استلم الترجمة المختومة أو احصل عليها إلكترونياً.",
        ),
      },
    ],
    faqs: [
      {
        q: L(
          "Are your translations accepted by UAE authorities?",
          "هل تقبل الجهات الإماراتية ترجماتكم؟",
        ),
        a: L(
          "Legal translations are prepared by licensed legal translators for official use. Tell us where the document will be submitted so we can advise on any extra requirements.",
          "يتم إعداد الترجمات القانونية بواسطة مترجمين قانونيين مرخصين للاستخدام الرسمي. أخبرنا بالجهة التي سيقدم إليها المستند لننصحك بأي متطلبات إضافية.",
        ),
      },
      {
        q: L("Which languages do you translate?", "ما هي اللغات التي تترجمونها؟"),
        a: L(
          "Arabic and English are our core languages. Other languages can be arranged on request.",
          "العربية والإنجليزية هما اللغتان الأساسيتان لدينا، ويمكن توفير لغات أخرى عند الطلب.",
        ),
      },
    ],
    related: ["attestation-services", "court-services", "typing-documents-clearing"],
  },
  {
    slug: "attestation-services",
    icon: "stamp",
    title: L("Attestation Services", "خدمات التصديق"),
    keyword: L("document attestation", "تصديق المستندات"),
    shortDescription: L(
      "Degree, birth and marriage certificate attestation, including MOFA attestation.",
      "تصديق الشهادات الدراسية وشهادات الميلاد والزواج، بما في ذلك تصديق وزارة الخارجية.",
    ),
    fullDescription: L(
      "Many UAE procedures, such as family visas and some employment visas, need attested certificates. We guide you through the attestation chain and handle the UAE Ministry of Foreign Affairs (MOFA) attestation step. We also advise on any home-country or embassy attestation needed before the document reaches the UAE.",
      "تتطلب العديد من الإجراءات في الإمارات، مثل تأشيرات العائلة وبعض تأشيرات العمل، شهادات مصدقة. نرشدك خلال مراحل التصديق ونتولى مرحلة تصديق وزارة الخارجية الإماراتية. كما ننصحك بأي تصديق مطلوب في بلدك أو من السفارة قبل وصول المستند إلى الإمارات.",
    ),
    subServices: [
      L("Educational certificate / degree attestation", "تصديق الشهادات الدراسية"),
      L("Birth certificate attestation", "تصديق شهادة الميلاد"),
      L("Marriage certificate attestation", "تصديق عقد الزواج"),
      L("MOFA (UAE) attestation", "تصديق وزارة الخارجية الإماراتية"),
      L("Commercial document attestation", "تصديق المستندات التجارية"),
    ],
    requiredDocuments: [
      L("Original certificate", "الشهادة الأصلية"),
      L("Passport copy of the certificate holder", "نسخة جواز سفر صاحب الشهادة"),
      L("Visa / Emirates ID copy (if resident)", "نسخة التأشيرة / الهوية (للمقيمين)"),
      L(
        "Home-country / embassy attestations already completed",
        "التصديقات المنجزة في بلد المنشأ / السفارة",
      ),
    ],
    process: [
      {
        title: L("Document review", "مراجعة المستند"),
        description: L(
          "We check the document and which attestations are already done.",
          "نراجع المستند والتصديقات المنجزة عليه.",
        ),
      },
      {
        title: L("Attestation plan", "خطة التصديق"),
        description: L(
          "We explain the remaining steps for your document and country.",
          "نوضح الخطوات المتبقية حسب المستند والدولة.",
        ),
      },
      {
        title: L("MOFA submission", "التقديم لوزارة الخارجية"),
        description: L(
          "We submit the document for UAE MOFA attestation.",
          "نقدم المستند لتصديق وزارة الخارجية الإماراتية.",
        ),
      },
      {
        title: L("Ready for use", "جاهز للاستخدام"),
        description: L(
          "You receive your attested document, ready for submission.",
          "تستلم مستندك المصدق جاهزاً للتقديم.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Why do I need certificate attestation?", "لماذا أحتاج إلى تصديق الشهادات؟"),
        a: L(
          "UAE authorities require attested documents to confirm they are genuine, for example for family visas or certain job categories.",
          "تطلب الجهات الإماراتية مستندات مصدقة للتأكد من صحتها، مثلاً لتأشيرات العائلة أو بعض فئات الوظائف.",
        ),
      },
      {
        q: L(
          "My certificate is not attested in my home country. Can you help?",
          "شهادتي غير مصدقة في بلدي. هل يمكنكم المساعدة؟",
        ),
        a: L(
          "Contact us with your document details and country. We will explain the steps required and how we can assist.",
          "تواصل معنا بتفاصيل المستند والدولة. سنشرح لك الخطوات المطلوبة وكيف يمكننا المساعدة.",
        ),
      },
    ],
    related: ["translation-services", "labour-immigration", "court-services"],
  },
  {
    slug: "tax-consultancy",
    icon: "receipt",
    title: L("Tax Consultancy", "الاستشارات الضريبية"),
    keyword: L("VAT registration", "التسجيل في ضريبة القيمة المضافة"),
    shortDescription: L(
      "VAT registration, VAT return filing and Corporate Tax registration.",
      "التسجيل في ضريبة القيمة المضافة وتقديم الإقرارات الضريبية والتسجيل في ضريبة الشركات.",
    ),
    fullDescription: L(
      "UAE VAT and Corporate Tax rules bring registration and filing obligations for many businesses. We help you understand whether you need to register, complete your registration with the Federal Tax Authority, and prepare and file your VAT returns on time. We work with your bookkeeping records so your filings are accurate and supported.",
      "تفرض أنظمة ضريبة القيمة المضافة وضريبة الشركات في الإمارات التزامات تسجيل وتقديم على كثير من الشركات. نساعدك على معرفة ما إذا كنت ملزماً بالتسجيل، وإتمام التسجيل لدى الهيئة الاتحادية للضرائب، وإعداد وتقديم إقرارات ضريبة القيمة المضافة في موعدها. نعمل على سجلاتك المحاسبية لتكون الإقرارات دقيقة وموثقة.",
    ),
    subServices: [
      L("VAT registration", "التسجيل في ضريبة القيمة المضافة"),
      L("VAT return filing", "تقديم إقرارات ضريبة القيمة المضافة"),
      L("VAT deregistration & amendments", "إلغاء وتعديل التسجيل الضريبي"),
      L("Corporate Tax registration", "التسجيل في ضريبة الشركات"),
      L("Tax compliance guidance", "إرشادات الامتثال الضريبي"),
    ],
    requiredDocuments: [
      L("Trade licence copy", "نسخة الرخصة التجارية"),
      L("Owner / partner passport & Emirates ID copies", "نسخ جوازات وهويات الملاك / الشركاء"),
      L("Memorandum / Articles of Association", "عقد التأسيس / النظام الأساسي"),
      L(
        "Financial records (turnover / sales details)",
        "السجلات المالية (تفاصيل المبيعات / الإيرادات)",
      ),
      L("Company bank account details", "بيانات الحساب البنكي للشركة"),
    ],
    process: [
      {
        title: L("Assessment", "التقييم"),
        description: L(
          "We review your business and confirm your tax obligations.",
          "نراجع نشاطك ونحدد التزاماتك الضريبية.",
        ),
      },
      {
        title: L("Records & documents", "السجلات والمستندات"),
        description: L(
          "We collect and check the required records and documents.",
          "نجمع ونراجع السجلات والمستندات المطلوبة.",
        ),
      },
      {
        title: L("Registration / filing", "التسجيل / التقديم"),
        description: L(
          "We complete the registration or return on the tax portal.",
          "نكمل التسجيل أو الإقرار عبر البوابة الضريبية.",
        ),
      },
      {
        title: L("Confirmation", "التأكيد"),
        description: L(
          "You receive confirmation and reminders for upcoming deadlines.",
          "تستلم التأكيد وتذكيرات بالمواعيد القادمة.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Do I need to register for VAT?", "هل يجب علي التسجيل في ضريبة القيمة المضافة؟"),
        a: L(
          "Registration depends on your taxable turnover and activities as per Federal Tax Authority rules. Contact us and we will assess your case.",
          "يعتمد التسجيل على إيراداتك الخاضعة للضريبة وأنشطتك وفق أنظمة الهيئة الاتحادية للضرائب. تواصل معنا لتقييم حالتك.",
        ),
      },
      {
        q: L(
          "Can you file my VAT returns every period?",
          "هل يمكنكم تقديم إقراراتي الضريبية في كل فترة؟",
        ),
        a: L(
          "Yes. We can prepare and file your returns each period, ideally alongside our bookkeeping service.",
          "نعم. يمكننا إعداد وتقديم إقراراتك في كل فترة، ويفضل أن يكون ذلك مع خدمة مسك الدفاتر لدينا.",
        ),
      },
    ],
    related: ["accounts-auditing", "business-setup", "pro-services"],
  },
  {
    slug: "accounts-auditing",
    icon: "calculator",
    title: L("Accounts & Auditing", "المحاسبة والتدقيق"),
    keyword: L("accounting services", "خدمات المحاسبة"),
    shortDescription: L(
      "Bookkeeping, financial statements and audit support for UAE businesses.",
      "مسك الدفاتر والقوائم المالية ودعم التدقيق للشركات في الإمارات.",
    ),
    fullDescription: L(
      "Good records are essential for VAT, Corporate Tax, licence renewals and bank requirements. We keep your books up to date, prepare financial statements and help you get ready for audits. Whether you are a startup or an established SME, we offer flexible support that fits your size and budget.",
      "السجلات الجيدة ضرورية لضريبة القيمة المضافة وضريبة الشركات وتجديد الرخص ومتطلبات البنوك. نحدّث دفاترك باستمرار، ونعد القوائم المالية، ونساعدك على الاستعداد للتدقيق. سواء كنت شركة ناشئة أو منشأة صغيرة أو متوسطة قائمة، نقدم دعماً مرناً يناسب حجمك وميزانيتك.",
    ),
    subServices: [
      L("Bookkeeping (monthly / quarterly)", "مسك الدفاتر (شهري / ربع سنوي)"),
      L("Financial statement preparation", "إعداد القوائم المالية"),
      L("Audit preparation & support", "التحضير للتدقيق ودعمه"),
      L("Payroll records", "سجلات الرواتب"),
      L("Management reports", "التقارير الإدارية"),
    ],
    requiredDocuments: [
      L("Trade licence copy", "نسخة الرخصة التجارية"),
      L("Bank statements", "كشوف الحساب البنكي"),
      L("Sales and purchase invoices", "فواتير المبيعات والمشتريات"),
      L("Expense receipts", "إيصالات المصروفات"),
      L("Previous financial statements (if any)", "القوائم المالية السابقة (إن وجدت)"),
    ],
    process: [
      {
        title: L("Discovery", "التعرف على النشاط"),
        description: L(
          "We understand your business, volume of transactions and needs.",
          "نتعرف على نشاطك وحجم معاملاتك واحتياجاتك.",
        ),
      },
      {
        title: L("Set-up", "الإعداد"),
        description: L(
          "We set up or review your chart of accounts and records.",
          "نعد أو نراجع دليل الحسابات والسجلات.",
        ),
      },
      {
        title: L("Ongoing bookkeeping", "مسك الدفاتر المستمر"),
        description: L(
          "We record transactions and reconcile accounts regularly.",
          "نسجل المعاملات ونطابق الحسابات بانتظام.",
        ),
      },
      {
        title: L("Reports & audit", "التقارير والتدقيق"),
        description: L(
          "We prepare financial statements and support your auditor.",
          "نعد القوائم المالية وندعم المدقق.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Do you work with small businesses?", "هل تعملون مع الشركات الصغيرة؟"),
        a: L(
          "Yes. Many of our clients are startups and small businesses. We tailor our service to your volume.",
          "نعم. كثير من عملائنا شركات ناشئة وصغيرة، ونصمم خدمتنا بما يتناسب مع حجم معاملاتك.",
        ),
      },
      {
        q: L("Do you provide audit reports?", "هل تقدمون تقارير التدقيق؟"),
        a: L(
          "We prepare your accounts for audit and coordinate with licensed auditors where an audit report is required.",
          "نجهز حساباتك للتدقيق وننسق مع مدققين مرخصين عند الحاجة إلى تقرير تدقيق.",
        ),
      },
    ],
    related: ["tax-consultancy", "business-setup", "pro-services"],
  },
  {
    slug: "court-services",
    icon: "scale",
    title: L("Court Services", "خدمات المحاكم"),
    keyword: L("court typing services", "طباعة معاملات المحاكم"),
    shortDescription: L(
      "Legal document preparation, court typing and notary support.",
      "إعداد المستندات القانونية وطباعة معاملات المحاكم ودعم الكاتب العدل.",
    ),
    fullDescription: L(
      "We prepare and type documents for court and notary procedures, such as applications, memoranda, powers of attorney and declarations. We make sure your documents follow the required format and language so your submission goes smoothly. Note: we provide document preparation and typing support; we are not a law firm and do not provide legal representation.",
      "نجهز ونطبع مستندات إجراءات المحاكم والكاتب العدل، مثل الطلبات والمذكرات والوكالات والإقرارات. نتأكد من مطابقة مستنداتك للصيغة واللغة المطلوبة لتسير معاملتك بسلاسة. ملاحظة: نقدم خدمة إعداد وطباعة المستندات فقط، ولسنا مكتب محاماة ولا نقدم تمثيلاً قانونياً.",
    ),
    subServices: [
      L("Court application typing", "طباعة طلبات المحاكم"),
      L("Power of attorney drafting", "صياغة الوكالات"),
      L("Notary document preparation", "إعداد مستندات الكاتب العدل"),
      L("Declarations & undertakings", "الإقرارات والتعهدات"),
      L(
        "Legal document translation (with our translation team)",
        "ترجمة المستندات القانونية (مع فريق الترجمة)",
      ),
    ],
    requiredDocuments: [
      L("Passport & Emirates ID copies of all parties", "نسخ جوازات وهويات جميع الأطراف"),
      L("Supporting documents for the case or transaction", "المستندات الداعمة للقضية أو المعاملة"),
      L("Trade licence (if a company is involved)", "الرخصة التجارية (إذا كانت شركة طرفاً)"),
    ],
    process: [
      {
        title: L("Requirement", "المتطلبات"),
        description: L(
          "Tell us which court or notary document you need.",
          "أخبرنا بالمستند المطلوب للمحكمة أو الكاتب العدل.",
        ),
      },
      {
        title: L("Drafting", "الصياغة"),
        description: L(
          "We draft and type the document in the required format.",
          "نصيغ ونطبع المستند بالصيغة المطلوبة.",
        ),
      },
      {
        title: L("Review", "المراجعة"),
        description: L("You review and confirm all details.", "تراجع جميع البيانات وتؤكدها."),
      },
      {
        title: L("Submission support", "دعم التقديم"),
        description: L(
          "We guide you on submission or notarisation steps.",
          "نرشدك لخطوات التقديم أو التوثيق.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Do you provide lawyers?", "هل توفرون محامين؟"),
        a: L(
          "No. We provide document preparation, typing and translation. For legal advice or representation, please consult a licensed lawyer.",
          "لا. نقدم إعداد المستندات وطباعتها وترجمتها. للاستشارة القانونية أو التمثيل يرجى مراجعة محامٍ مرخص.",
        ),
      },
      {
        q: L("Can you prepare a power of attorney?", "هل يمكنكم إعداد وكالة؟"),
        a: L(
          "Yes. We draft the power of attorney in the required format and guide you on notarisation.",
          "نعم. نصيغ الوكالة بالصيغة المطلوبة ونرشدك لخطوات توثيقها.",
        ),
      },
    ],
    related: ["translation-services", "attestation-services", "typing-documents-clearing"],
  },
  {
    slug: "insurance-services",
    icon: "shield",
    title: L("Insurance Services", "خدمات التأمين"),
    keyword: L("health insurance", "التأمين الصحي"),
    shortDescription: L(
      "Health insurance, visa medical insurance and business insurance.",
      "التأمين الصحي وتأمين التأشيرات والتأمين التجاري.",
    ),
    fullDescription: L(
      "Health insurance is required for residence visas in many emirates, and businesses need the right cover for their staff and operations. We help you arrange suitable health insurance for visa processing, family members and employees, as well as common business insurance policies, through licensed insurance providers.",
      "يعد التأمين الصحي شرطاً لتأشيرات الإقامة في كثير من الإمارات، وتحتاج الشركات إلى تغطية مناسبة لموظفيها وأعمالها. نساعدك في ترتيب التأمين الصحي المناسب لمعاملات التأشيرة وأفراد العائلة والموظفين، إضافة إلى وثائق التأمين التجاري الشائعة، عبر شركات تأمين مرخصة.",
    ),
    subServices: [
      L("Individual health insurance", "التأمين الصحي للأفراد"),
      L("Visa medical insurance", "التأمين الصحي للتأشيرات"),
      L("Family health insurance", "التأمين الصحي للعائلة"),
      L("Employee group health insurance", "التأمين الصحي الجماعي للموظفين"),
      L("Business insurance", "التأمين التجاري"),
    ],
    requiredDocuments: [
      L("Passport copy", "نسخة جواز السفر"),
      L("Visa / entry permit / Emirates ID copy", "نسخة التأشيرة / تصريح الدخول / الهوية"),
      L("Date of birth and contact details", "تاريخ الميلاد وبيانات التواصل"),
      L(
        "Trade licence & employee list (for company plans)",
        "الرخصة التجارية وقائمة الموظفين (لخطط الشركات)",
      ),
    ],
    process: [
      {
        title: L("Needs check", "تحديد الاحتياج"),
        description: L(
          "We understand who needs cover and for what purpose.",
          "نتعرف على من يحتاج إلى التغطية ولأي غرض.",
        ),
      },
      {
        title: L("Options", "الخيارات"),
        description: L(
          "We share suitable plans from licensed providers.",
          "نعرض خطط مناسبة من شركات مرخصة.",
        ),
      },
      {
        title: L("Application", "الطلب"),
        description: L("We complete the application with your documents.", "نكمل الطلب بمستنداتك."),
      },
      {
        title: L("Policy issued", "إصدار الوثيقة"),
        description: L(
          "You receive your policy, ready for visa processing if required.",
          "تستلم الوثيقة جاهزة لمعاملات التأشيرة عند الحاجة.",
        ),
      },
    ],
    faqs: [
      {
        q: L("Is health insurance mandatory for a visa?", "هل التأمين الصحي إلزامي للتأشيرة؟"),
        a: L(
          "Health insurance is mandatory for residence visas in several emirates. We confirm the current requirement for your emirate and visa type.",
          "التأمين الصحي إلزامي لتأشيرات الإقامة في عدة إمارات. نؤكد لك المتطلبات الحالية حسب الإمارة ونوع التأشيرة.",
        ),
      },
      {
        q: L("Can you insure my whole family?", "هل يمكنكم تأمين عائلتي بالكامل؟"),
        a: L(
          "Yes. We can arrange family plans covering you and your dependants.",
          "نعم. يمكننا ترتيب خطط عائلية تغطيك أنت ومعاليك.",
        ),
      },
    ],
    related: ["labour-immigration", "business-setup", "pro-services"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(service: Service) {
  return service.related.map((slug) => getService(slug)).filter((s): s is Service => Boolean(s));
}
