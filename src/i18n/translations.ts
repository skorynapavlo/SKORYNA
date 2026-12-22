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
    title: "RF shielding for MRI rooms: designed, built and installed in Ukraine",
    lead: "Faraday cages, shielded doors and windows, quench pipes. For facilities in Ukraine and abroad.",
    viewProjects: "See projects",
    discuss: "Discuss a project",
    waveLabel: "up to 100 dB attenuation",
    waveAlt: "Illustration: a radio-frequency signal is attenuated as it passes the shield",
  },
  about: {
    title: "About",
    p1: "I have worked with MRI and CT equipment for more than 20 years. From 2009 to 2019 I headed the service department of a medical equipment service company. Since 2019 I have been the founder and technical director of a company that manufactures RF shielding for MRI rooms.",
    p2: "Every shielded room is engineered for the exact dimensions and requirements of the facility, from site measurements to commissioning.",
  },
  expertise: {
    title: "Expertise",
    lead: "Turnkey delivery of RF shielding for MRI rooms, from site measurements to commissioning.",
    specs: [
      { label: "Attenuation", value: "up to 100 dB" },
      { label: "MRI systems", value: "0.2–3 T" },
      { label: "From concept to installation", value: "4–8 weeks" },
    ],
    stepsTitle: "How a project runs",
    steps: [
      { title: "Site measurements", desc: "Exact dimensions of the room." },
      { title: "Design", desc: "Engineering tailored to the facility and the scanner." },
      { title: "Manufacturing", desc: "Cages, doors and windows made in Ukraine." },
      { title: "Delivery", desc: "Shipping to the site, in Ukraine or abroad." },
      { title: "Installation and commissioning", desc: "Assembly of the shielded room on site and start-up." },
    ],
  },
  projects: {
    title: "Completed projects",
    description:
      "Faraday cages and RF shielding systems for MRI, designed, manufactured and installed in Ukraine.",
    tickerLabel: "Designed for MRI systems from",
    viewGallery: "View photos",
    items: {
      cages: {
        title: "RF cages",
        description: "Turnkey shielded rooms for 0.2–3 T MRI systems. Installation and commissioning included.",
        specs: ["0.2–3 T compatible", "Turnkey delivery"],
      },
      doors: {
        title: "RF shielded doors",
        description: "Doors with continuous special gaskets for consistent shielding performance.",
        specs: ["Up to 100 dB attenuation"],
      },
      windows: {
        title: "RF shielded windows",
        description:
          "Windows with a special mesh interlayer: a clear view into the MRI suite without compromising shielding.",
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
      {
        period: "2019 – present",
        role: "Founder and technical director",
        desc: "Manufacturing of RF shielding systems for MRI rooms.",
      },
      {
        period: "2009 – 2019",
        role: "Head of the service department",
        desc: "Medical equipment service company.",
      },
      {
        period: "Education",
        role: "Bachelor’s degree",
        desc: "National Technical University of Ukraine (Kyiv Polytechnic Institute).",
      },
    ],
  },
  contact: {
    title: "Let’s discuss your project",
    description:
      "For a quote on a custom enclosure or a technical consultation, use the form or write to me directly.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    companyLabel: "Company",
    companyPlaceholder: "Organization",
    emailLabel: "Email",
    emailPlaceholder: "name@company.com",
    detailsLabel: "Project details",
    detailsPlaceholder: "Tell me about your MRI shielding requirements…",
    send: "Send message",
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
    title: "РЧ-екранування для МРТ: проєктування, виготовлення та монтаж в Україні",
    lead: "Клітки Фарадея, екрановані двері й вікна, квенч-труби. Для об’єктів в Україні та за кордоном.",
    viewProjects: "Переглянути проєкти",
    discuss: "Обговорити проєкт",
    waveLabel: "ослаблення до 100 дБ",
    waveAlt: "Ілюстрація: радіочастотний сигнал слабшає, проходячи крізь екран",
  },
  about: {
    title: "Про мене",
    p1: "Понад 20 років я працюю з обладнанням для МРТ та КТ. З 2009 до 2019 року очолював сервісний відділ компанії з обслуговування медичного обладнання. З 2019 року — засновник і технічний директор компанії, що виготовляє системи РЧ-екранування для МРТ.",
    p2: "Кожну екрановану кімнату проєктую під точні розміри та вимоги конкретного об’єкта: від замірів до введення в експлуатацію.",
  },
  expertise: {
    title: "Експертиза",
    lead: "Комплексна поставка РЧ-екранування для кімнат МРТ під ключ: від замірів до введення в експлуатацію.",
    specs: [
      { label: "Ослаблення", value: "до 100 дБ" },
      { label: "Системи МРТ", value: "0,2–3 Тл" },
      { label: "Від концепції до монтажу", value: "4–8 тижнів" },
    ],
    stepsTitle: "Як проходить проєкт",
    steps: [
      { title: "Заміри на об’єкті", desc: "Точні розміри приміщення." },
      { title: "Проєктування", desc: "Рішення під конкретний об’єкт і томограф." },
      { title: "Виробництво", desc: "Клітки, двері та вікна виготовляються в Україні." },
      { title: "Доставка", desc: "Постачання на об’єкт в Україні чи за кордоном." },
      { title: "Монтаж і введення в експлуатацію", desc: "Збирання екранованої кімнати на місці та пуск." },
    ],
  },
  projects: {
    title: "Реалізовані проєкти",
    description:
      "Клітки Фарадея та системи РЧ-екранування для МРТ, спроєктовані, виготовлені та змонтовані в Україні.",
    tickerLabel: "Розраховано на системи МРТ від",
    viewGallery: "Дивитися фото",
    items: {
      cages: {
        title: "РЧ-клітки",
        description: "Екрановані кімнати під ключ для систем МРТ 0,2–3 Тл. Монтаж і введення в експлуатацію включені.",
        specs: ["Сумісність 0,2–3 Тл", "Поставка під ключ"],
      },
      doors: {
        title: "РЧ-екрановані двері",
        description: "Двері зі спеціальним суцільним ущільненням для стабільного екранування.",
        specs: ["До 100 дБ ослаблення"],
      },
      windows: {
        title: "РЧ-екрановані вікна",
        description:
          "Вікна зі спеціальним сітчастим прошарком: чітко видно кабінет МРТ, а екранування не порушується.",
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
      {
        period: "2019 – наш час",
        role: "Засновник і технічний директор",
        desc: "Виробництво систем РЧ-екранування для кімнат МРТ.",
      },
      {
        period: "2009 – 2019",
        role: "Керівник сервісного відділу",
        desc: "Компанія з обслуговування медичного обладнання.",
      },
      {
        period: "Освіта",
        role: "Бакалавр",
        desc: "Національний технічний університет України «Київський політехнічний інститут».",
      },
    ],
  },
  contact: {
    title: "Обговоримо ваш проєкт",
    description:
      "Для розрахунку вартості проєкту або технічної консультації скористайтеся формою чи напишіть мені напряму.",
    nameLabel: "Ім’я",
    namePlaceholder: "Ваше ім’я",
    companyLabel: "Компанія",
    companyPlaceholder: "Організація",
    emailLabel: "Електронна пошта",
    emailPlaceholder: "name@company.com",
    detailsLabel: "Деталі проєкту",
    detailsPlaceholder: "Розкажіть про ваші вимоги до екранування МРТ…",
    send: "Надіслати повідомлення",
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
