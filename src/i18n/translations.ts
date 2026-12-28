export type Locale = "en" | "uk";

const en = {
  nav: {
    about: "About",
    expertise: "Expertise",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    menu: "Menu",
    language: "Language",
  },
  hero: {
    stats: ["Up to 100 dB attenuation", "4–8 weeks to installation", "20+ years in MRI and CT"],
    title: "MRI RF cages,\nfrom site survey to handover",
    lead: "Keep outside radio noise away from your scanner.\nWe design, build and install cages,\ndoors, windows and quench pipes.\nIn Ukraine and abroad.",
    viewProjects: "View our work",
    discuss: "Discuss your project",
    waveLabel: "up to 100 dB attenuation",
    waveAlt: "Illustration: a radio-frequency signal is attenuated as it passes the shield",
  },
  about: {
    title: "About",
    p1: "I have worked with MRI and CT for over 20 years, ten of them as head of a service department, seeing how equipment performs after installation. Since 2019 I have run a company that makes RF shielding.",
    p2: "So I design each room for more than the drawings: for the people who will work in it and service the scanner.",
  },
  expertise: {
    headline: "An MRI room ready for your scanner",
    title: "Expertise",
    lead: "We build and install RF shielding together with the interior work: ventilation and finishing.",
    specs: [
      { label: "Attenuation", value: "up to 100 dB" },
      { label: "MRI systems", value: "0.2–3 T" },
      { label: "From concept to installation", value: "4–8 weeks" },
    ],
    stepsTitle: "How a project runs",
    steps: [
      { title: "Survey", desc: "We take exact room measurements." },
      { title: "Design", desc: "We plan around your site and scanner model." },
      { title: "Manufacturing", desc: "We make the cage, doors, windows and quench pipes in Ukraine." },
      { title: "Delivery", desc: "We ship everything to your site, in Ukraine or abroad." },
      { title: "Installation and handover", desc: "We assemble and finish the room, then commission it." },
    ],
  },
  projects: {
    title: "Completed projects",
    description:
      "MRI rooms we have shielded and installed in Ukraine.",
    tickerLabel: "Designed for MRI systems from",
    viewGallery: "View photos",
    items: {
      cages: {
        title: "RF cages",
        description: "A shielded room built around your scanner, installed and commissioned.",
        specs: ["0.2–3 T compatible", "Turnkey delivery"],
      },
      doors: {
        title: "RF doors",
        description: "A continuous perimeter seal, so the door does not become the weak point.",
        specs: ["Up to 100 dB attenuation"],
      },
      windows: {
        title: "RF windows",
        description:
          "The operator sees the patient, while a mesh layer in the glass keeps the shielding intact.",
        specs: ["Up to 100 dB attenuation", "Anti-glare coating"],
      },
    },
    clients: [
      { name: "ProHealth", location: "Ternopil, Ukraine", mriManufacturer: "siemens" },
      { name: "Oxford Medical", location: "Kyiv, Ukraine", mriManufacturer: "ge" },
      { name: "Sumy Regional Clinical Hospital", location: "Sumy, Ukraine", mriManufacturer: "siemens" },
      {
        name: "Main Military Medical Clinical Center of the State Border Guard Service of Ukraine",
        location: "Kyiv, Ukraine",
        mriManufacturer: "fujifilm",
      },
      { name: "Hospital of Saint Luke", location: "Lviv, Ukraine", mriManufacturer: "philips" },
    ],
  },
  experience: {
    title: "Experience",
    rows: [
      { period: "2019 – present", role: "Founder and Technical Director", desc: "RF shielding for MRI rooms." },
      { period: "2009 – 2019", role: "Head of Service Department", desc: "Company supplying and servicing Hitachi (now Fujifilm) MRI, CT and ultrasound systems." },
      { period: "2007 – 2009", role: "MRI Service Engineer, Philips", desc: "Maintenance of MRI scanners." },
      { period: "Education and training", role: "Bachelor’s degree", desc: "Igor Sikorsky Kyiv Polytechnic Institute.\nMRI, CT and ultrasound training from Philips and Hitachi (now Fujifilm)." },
    ],
  },
  contact: {
    title: "Let’s discuss your project",
    description:
      "Tell me which scanner you plan to install, where the site is and when you want to start. I will reply and confirm the details needed for a quote.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    companyLabel: "Company",
    companyPlaceholder: "Organization",
    emailLabel: "Email",
    emailPlaceholder: "name@company.com",
    detailsLabel: "Project details",
    detailsPlaceholder: "Tell me about your MRI shielding requirements…",
    send: "Send inquiry",
    sending: "Sending…",
    toastTitle: "Message sent",
    toastDescription: "I will get back to you within 24 hours.",
    errorTitle: "Message not sent",
    errorDescription: "Something went wrong. Please try again or email me directly.",
  },
  footer: {
    tagline: "Precision RF shielding for MRI systems",
    rights: "All rights reserved.",
  },
};

export type Translations = typeof en;

const uk: Translations = {
  nav: {
    about: "Про мене",
    expertise: "Експертиза",
    projects: "Проєкти",
    experience: "Досвід",
    contact: "Контакти",
    menu: "Меню",
    language: "Мова",
  },
  hero: {
    stats: ["Ослаблення до 100 дБ", "4–8 тижнів до монтажу", "20+ років із МРТ та КТ"],
    title: "РЧ-клітка для МРТ:\nвід замірів до запуску",
    lead: "Щоб МРТ не заважали зовнішні радіосигнали.\nПроєктуємо, виготовляємо та монтуємо клітки,\nдвері, вікна й квенч-труби.\nВ Україні й за кордоном.",
    viewProjects: "Переглянути роботи",
    discuss: "Обговорити проєкт",
    waveLabel: "ослаблення до 100 дБ",
    waveAlt: "Ілюстрація: радіочастотний сигнал слабшає, проходячи крізь екран",
  },
  about: {
    title: "Про мене",
    p1: "Понад 20 років я працюю з МРТ та КТ. Десять із них очолював сервісний відділ і бачив, як працює обладнання після запуску. З 2019 року керую компанією, що виготовляє РЧ-екранування.",
    p2: "Тому проєктую кімнату не лише під креслення, а й під людей, які в ній працюватимуть і обслуговуватимуть томограф.",
  },
  expertise: {
    headline: "Кімната МРТ, готова до томографа",
    title: "Експертиза",
    lead: "Виготовляємо та монтуємо РЧ-екранування разом із внутрішніми роботами: вентиляцією та оздобленням.",
    specs: [
      { label: "Ослаблення", value: "до 100 дБ" },
      { label: "Системи МРТ", value: "0,2–3 Тл" },
      { label: "Від концепції до монтажу", value: "4–8 тижнів" },
    ],
    stepsTitle: "Як проходить проєкт",
    steps: [
      { title: "Заміри", desc: "Знімаємо точні розміри приміщення." },
      { title: "Проєктування", desc: "Враховуємо ваш об’єкт і модель томографа." },
      { title: "Виробництво", desc: "Виготовляємо клітку, двері, вікна та квенч-труби в Україні." },
      { title: "Доставка", desc: "Привозимо все на об’єкт, в Україні чи за кордоном." },
      { title: "Монтаж і запуск", desc: "Збираємо кімнату, оздоблюємо та вводимо в експлуатацію." },
    ],
  },
  projects: {
    title: "Реалізовані проєкти",
    description:
      "Кімнати МРТ, які ми екранували та змонтували в Україні.",
    tickerLabel: "Розраховано на системи МРТ від",
    viewGallery: "Дивитися фото",
    items: {
      cages: {
        title: "РЧ-клітки",
        description: "Екранована кімната під ваш томограф, із монтажем і введенням в експлуатацію.",
        specs: ["Сумісність 0,2–3 Тл", "Поставка під ключ"],
      },
      doors: {
        title: "РЧ-двері",
        description: "Суцільне ущільнення по контуру, щоб двері не стали слабким місцем.",
        specs: ["До 100 дБ ослаблення"],
      },
      windows: {
        title: "РЧ-вікна",
        description:
          "Оператор бачить пацієнта, а сітчастий прошарок у склі зберігає екранування.",
        specs: ["До 100 дБ ослаблення", "Антиблікове покриття"],
      },
    },
    clients: [
      { name: "ПроХелс", location: "Тернопіль, Україна", mriManufacturer: "siemens" },
      { name: "Оксфорд Медікал", location: "Київ, Україна", mriManufacturer: "ge" },
      { name: "Сумська обласна клінічна лікарня", location: "Суми, Україна", mriManufacturer: "siemens" },
      {
        name: "Головний військово-медичний клінічний центр Державної прикордонної служби України",
        location: "Київ, Україна",
        mriManufacturer: "fujifilm",
      },
      { name: "Лікарня Святого Луки", location: "Львів, Україна", mriManufacturer: "philips" },
    ],
  },
  experience: {
    title: "Досвід",
    rows: [
      { period: "2019 – дотепер", role: "Засновник і технічний директор", desc: "Виробництво РЧ-екранування для кімнат МРТ." },
      { period: "2009 – 2019", role: "Керівник сервісного відділу", desc: "Компанія з постачання та сервісу МРТ, КТ та УЗД-систем Hitachi (нині Fujifilm)." },
      { period: "2007 – 2009", role: "Сервісний інженер МРТ, Philips", desc: "Технічне обслуговування МР-томографів." },
      { period: "Освіта та навчання", role: "Бакалавр", desc: "КПІ ім. Ігоря Сікорського.\nТренінги з МРТ, КТ та УЗД від Philips і Hitachi (нині Fujifilm)." },
    ],
  },
  contact: {
    title: "Обговоримо ваш проєкт",
    description:
      "Напишіть, який томограф плануєте, де розташований об’єкт і коли хочете запуститися. Відповім і уточню деталі для розрахунку.",
    nameLabel: "Ім’я",
    namePlaceholder: "Ваше ім’я",
    companyLabel: "Компанія",
    companyPlaceholder: "Організація",
    emailLabel: "Електронна пошта",
    emailPlaceholder: "name@company.com",
    detailsLabel: "Деталі проєкту",
    detailsPlaceholder: "Розкажіть про ваші вимоги до екранування МРТ…",
    send: "Надіслати запит",
    sending: "Надсилання…",
    toastTitle: "Повідомлення надіслано",
    toastDescription: "Я зв’яжуся з вами протягом 24 годин.",
    errorTitle: "Не вдалося надіслати повідомлення",
    errorDescription: "Сталася помилка. Спробуйте ще раз або напишіть мені напряму на пошту.",
  },
  footer: {
    tagline: "Високоякісне РЧ-екранування для систем МРТ",
    rights: "Усі права захищено.",
  },
};

export const translations: Record<Locale, Translations> = { en, uk };
