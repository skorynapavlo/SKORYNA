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
    title: "MRI RF cages,\nfrom site survey to handover",
    lead: "Keep outside radio noise away from your scanner.\nWe design, build and install cages,\ndoors, windows and quench pipes.\nIn Ukraine and abroad.",
    viewProjects: "View our work",
    discuss: "Discuss your project",
    waveLabel: "up to 100 dB attenuation",
    waveAlt: "Illustration: a radio-frequency signal is attenuated as it passes the shield",
  },
  about: {
    title: "About",
    p1: "I started as an MRI service engineer (Philips), then spent ten years heading the service department of a company that supplied and serviced Hitachi (now Fujifilm) systems. I have completed MRI, CT and ultrasound training with Philips and Hitachi. Since 2019 I have run a company that makes RF shielding.",
    p2: "So I know the scanner from the inside, and I design each room for more than the drawings: for the people who will work in it and service the equipment.",
  },
  expertise: {
    headline: "A turnkey shielded MRI room",
    title: "Expertise",
    lead: "We shield the room, install the quench pipe plus ventilation and electrics inside the cage, and finish the interior. You get a space ready for your scanner.",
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
      "MRI rooms built to the requirements of leading scanner manufacturers.",
    viewGallery: "View photos",
    items: {
      cages: {
        title: "RF cages",
        description: "A turnkey shielded room built around your scanner, from site survey to commissioning.",
        specs: [],
      },
      doors: {
        title: "RF doors",
        description: "A continuous perimeter seal, so the door does not become the weak point.",
        specs: [],
      },
      windows: {
        title: "RF windows",
        description:
          "The operator sees the patient, while a mesh layer in the glass keeps the shielding intact.",
        specs: [],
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
      { period: "2007 – 2009", role: "MRI Service Engineer", desc: "Maintenance of MRI scanners (Philips)." },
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
    title: "РЧ-клітка для МРТ:\nвід замірів до запуску",
    lead: "Щоб МРТ не заважали зовнішні радіосигнали.\nПроєктуємо, виготовляємо та монтуємо клітки,\nдвері, вікна й квенч-труби.\nВ Україні й за кордоном.",
    viewProjects: "Переглянути роботи",
    discuss: "Обговорити проєкт",
    waveLabel: "ослаблення до 100 дБ",
    waveAlt: "Ілюстрація: радіочастотний сигнал слабшає, проходячи крізь екран",
  },
  about: {
    title: "Про мене",
    p1: "Я починав сервісним інженером МРТ (Philips), потім десять років керував сервісним відділом компанії, яка постачала та обслуговувала системи Hitachi (нині Fujifilm). Проходив тренінги з МРТ, КТ та УЗД у Philips і Hitachi. З 2019 року керую компанією, що виготовляє РЧ-екранування.",
    p2: "Тому знаю томограф зсередини і проєктую кімнату не лише за кресленнями, а й для людей, які в ній працюватимуть та обслуговуватимуть обладнання.",
  },
  expertise: {
    headline: "Екранована кімната МРТ під ключ",
    title: "Експертиза",
    lead: "Екрануємо кімнату, монтуємо квенч-трубу, а також вентиляцію та електрику всередині клітки, робимо оздоблення. Ви отримуєте приміщення, готове до встановлення томографа.",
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
      "Кімнати МРТ, що відповідають вимогам провідних виробників томографів.",
    viewGallery: "Дивитися фото",
    items: {
      cages: {
        title: "РЧ-клітки",
        description: "Екранована кімната для вашого томографа під ключ: від замірів до введення в експлуатацію.",
        specs: [],
      },
      doors: {
        title: "РЧ-двері",
        description: "Суцільне ущільнення по контуру, щоб двері не стали слабким місцем.",
        specs: [],
      },
      windows: {
        title: "РЧ-вікна",
        description:
          "Оператор бачить пацієнта, а сітчастий прошарок у склі зберігає екранування.",
        specs: [],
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
      { period: "2007 – 2009", role: "Сервісний інженер МРТ", desc: "Технічне обслуговування МР-томографів (Philips)." },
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
