(() => {
  "use strict";

  const USERS_KEY = "df_users";
  const MESSAGES_KEY = "df_messages";
  const CURRENT_USER_KEY = "df_current_user";
  const LANG_KEY = "df_lang";
  const THEME_KEY = "df_theme";

  const specialties = ["Kardiolog", "Stomatolog", "Pediatr", "Nevrolog", "Dermatolog", "Terapevt", "Xirurg"];
  const specialtyTranslations = {
    Kardiolog: { uz: "Kardiolog", en: "Cardiologist", ru: "Кардиолог" },
    Stomatolog: { uz: "Stomatolog", en: "Dentist", ru: "Стоматолог" },
    Pediatr: { uz: "Pediatr", en: "Pediatrician", ru: "Педиатр" },
    Nevrolog: { uz: "Nevrolog", en: "Neurologist", ru: "Невролог" },
    Dermatolog: { uz: "Dermatolog", en: "Dermatologist", ru: "Дерматолог" },
    Terapevt: { uz: "Terapevt", en: "General practitioner", ru: "Терапевт" },
    Xirurg: { uz: "Xirurg", en: "Surgeon", ru: "Хирург" }
  };

  const translations = {
    uz: {
      language: "Til", welcomeEyebrow: "ISHONCHLI TIBBIY YORDAM", welcomeTitle: "Kerakli shifokorni topish endi oson.",
      welcomeDescription: "Mutaxassislarni ko‘ring, ular bilan bog‘laning va sog‘lig‘ingizga e’tibor qarating.",
      welcomePoint1: "Mutaxassislar katalogi", welcomePoint2: "To‘g‘ridan-to‘g‘ri xabar yuborish",
      welcomePoint3: "Ma’lumotlar faqat qurilmangizda saqlanadi", authEyebrow: "XUSH KELIBSIZ",
      authTitle: "Hisobingizga kiring", authDescription: "Davom etish uchun ma’lumotlaringizni kiriting.",
      roleLabel: "Siz kimsiz?", roleSeeker: "Shifokor qidiruvchi", roleDoctor: "Shifokor",
      nameLabel: "Ism va familiya", namePlaceholder: "Ism va familiyangiz", phoneLabel: "Telefon raqami",
      specialtyLabel: "Shifokor turi / mutaxassisligi", chooseSpecialty: "Mutaxassislikni tanlang",
      experienceLabel: "Ish tajribasi (yil)", experiencePlaceholder: "Masalan, 8",
      colleagueLabel: "Hamkasb / hamshifokor (ixtiyoriy)", colleagueNamePlaceholder: "Ismi",
      colleaguePhonePlaceholder: "Hamkasb telefoni", bioLabel: "Qisqacha ma’lumot (Bio)",
      bioPlaceholder: "Tajribangiz va yo‘nalishingiz haqida", authSubmit: "Kirish / Ro‘yxatdan o‘tish",
      authHint: "Shu telefon raqami bilan qayta kirsangiz, hisobingiz ochiladi.",
      directoryEyebrow: "SHIFOKORLAR KATALOGI", hello: "Salom", seekerIntro: "O‘zingizga mos mutaxassisni toping va bog‘laning.",
      logout: "Chiqish", searchDoctors: "Shifokor qidirish", searchHint: "Mutaxassislik, ism, hamkasb yoki telefon orqali qidiring.",
      specialtyFilterLabel: "Mutaxassislik bo‘yicha filtr", allSpecialties: "Barcha mutaxassisliklar",
      doctorSearchLabel: "Ism, hamkasb yoki telefon bo‘yicha qidiruv",
      doctorSearchPlaceholder: "Ism, hamkasb yoki telefon", myMessagesEyebrow: "MULOQOTLAR",
      myMessagesTitle: "Mening xabarlarim va shifokor javoblari", doctorCabinet: "SHIFOKOR KABINETI",
      welcome: "Xush kelibsiz", doctorIntro: "Profilingiz va sizga kelgan murojaatlar.",
      inboxEyebrow: "MUROJAATLAR", inboxTitle: "Kiruvchi xabarlar", closeDialog: "Oynani yopish",
      contactDoctor: "SHIFOKORGA MUROJAAT", sendMessage: "Xabar yuborish", messageLabel: "Xabar matni",
      messagePlaceholder: "Murojaatingizni yozing...", years: "yil tajriba", colleague: "Hamkasb",
      noColleague: "Ko‘rsatilmagan", call: "Qo‘ng‘iroq qilish", noDoctors: "Bu filtr bo‘yicha shifokor topilmadi. Boshqa qidiruvni sinab ko‘ring.",
      noMessages: "Hozircha sizga kelgan xabarlar yo‘q.", noSentMessages: "Hozircha xabar yubormagansiz.",
      noReply: "Shifokor javobi kutilmoqda.", reply: "Javob", repliedAt: "Javob berilgan vaqt",
      sentAt: "Yuborilgan vaqt", unread: "O‘qilmagan", read: "O‘qilgan", markRead: "O‘qildi deb belgilash",
      markUnread: "O‘qilmagan deb belgilash", replyPlaceholder: "Javobingizni yozing...", sendReply: "Javobni yuborish",
      unreadCount: "o‘qilmagan", messagesCount: "ta xabar", noBio: "Bio ma’lumoti kiritilmagan.",
      authRequired: "Ism va telefon raqamini kiriting. Telefon kamida 9 ta raqamdan iborat bo‘lsin.",
      doctorRequired: "Mutaxassislik, ish tajribasi va qisqacha bio ma’lumotini to‘ldiring.",
      invalidExperience: "Ish tajribasi 0–80 yil oralig‘ida bo‘lishi kerak.",
      storageError: "Ma’lumotni saqlab bo‘lmadi. Brauzer xotirasi sozlamalarini tekshiring.",
      messageRequired: "Xabar matnini kiriting.", replyRequired: "Javob matnini kiriting.",
      messageSent: "Xabaringiz shifokorga yuborildi.", replySent: "Javob yuborildi.",
      readSavedError: "Xabar holatini saqlab bo‘lmadi.", dayMode: "Kunduzgi rejim", nightMode: "Tungi rejim",
      experience: "Tajriba", doctor: "Shifokor", seeker: "Qidiruvchi", sentTo: "Qabul qiluvchi"
    },
    en: {
      language: "Language", welcomeEyebrow: "TRUSTED HEALTHCARE", welcomeTitle: "Finding the right doctor is now easy.",
      welcomeDescription: "Explore specialists, get in touch, and take care of your health.",
      welcomePoint1: "Specialist directory", welcomePoint2: "Direct messaging",
      welcomePoint3: "Your data stays on this device", authEyebrow: "WELCOME",
      authTitle: "Sign in to your account", authDescription: "Enter your details to continue.",
      roleLabel: "Who are you?", roleSeeker: "Looking for a doctor", roleDoctor: "Doctor",
      nameLabel: "Full name", namePlaceholder: "Your full name", phoneLabel: "Phone number",
      specialtyLabel: "Doctor type / specialty", chooseSpecialty: "Choose a specialty",
      experienceLabel: "Work experience (years)", experiencePlaceholder: "For example, 8",
      colleagueLabel: "Colleague / co-doctor (optional)", colleagueNamePlaceholder: "Name",
      colleaguePhonePlaceholder: "Colleague phone", bioLabel: "Short bio",
      bioPlaceholder: "Your experience and area of practice", authSubmit: "Sign in / Register",
      authHint: "Use the same phone number to return to your account.",
      directoryEyebrow: "DOCTOR DIRECTORY", hello: "Hello", seekerIntro: "Find a specialist who suits you and get in touch.",
      logout: "Log out", searchDoctors: "Find a doctor", searchHint: "Search by specialty, name, colleague, or phone.",
      specialtyFilterLabel: "Filter by specialty", allSpecialties: "All specialties",
      doctorSearchLabel: "Search by name, colleague, or phone",
      doctorSearchPlaceholder: "Name, colleague, or phone", myMessagesEyebrow: "CONVERSATIONS",
      myMessagesTitle: "My messages and doctor replies", doctorCabinet: "DOCTOR DASHBOARD",
      welcome: "Welcome", doctorIntro: "Your profile and incoming requests.",
      inboxEyebrow: "REQUESTS", inboxTitle: "Inbox", closeDialog: "Close dialog",
      contactDoctor: "CONTACT THE DOCTOR", sendMessage: "Send a message", messageLabel: "Message",
      messagePlaceholder: "Write your message...", years: "years experience", colleague: "Colleague",
      noColleague: "Not provided", call: "Call", noDoctors: "No doctors match these filters. Try another search.",
      noMessages: "You have no messages yet.", noSentMessages: "You have not sent any messages yet.",
      noReply: "Waiting for the doctor's reply.", reply: "Reply", repliedAt: "Replied",
      sentAt: "Sent", unread: "Unread", read: "Read", markRead: "Mark as read",
      markUnread: "Mark as unread", replyPlaceholder: "Write your reply...", sendReply: "Send reply",
      unreadCount: "unread", messagesCount: "messages", noBio: "No bio provided.",
      authRequired: "Enter your name and phone number. Phone must contain at least 9 digits.",
      doctorRequired: "Complete specialty, work experience, and short bio.",
      invalidExperience: "Experience must be between 0 and 80 years.",
      storageError: "Could not save data. Check your browser storage settings.",
      messageRequired: "Enter a message.", replyRequired: "Enter a reply.",
      messageSent: "Your message has been sent to the doctor.", replySent: "Reply sent.",
      readSavedError: "Could not save message status.", dayMode: "Light mode", nightMode: "Dark mode",
      experience: "Experience", doctor: "Doctor", seeker: "Seeker", sentTo: "To"
    },
    ru: {
      language: "Язык", welcomeEyebrow: "НАДЁЖНАЯ МЕДИЦИНСКАЯ ПОМОЩЬ", welcomeTitle: "Найти подходящего врача теперь просто.",
      welcomeDescription: "Выбирайте специалистов, связывайтесь с ними и заботьтесь о здоровье.",
      welcomePoint1: "Каталог специалистов", welcomePoint2: "Прямые сообщения",
      welcomePoint3: "Данные хранятся только на вашем устройстве", authEyebrow: "ДОБРО ПОЖАЛОВАТЬ",
      authTitle: "Войдите в аккаунт", authDescription: "Введите данные, чтобы продолжить.",
      roleLabel: "Кто вы?", roleSeeker: "Ищу врача", roleDoctor: "Врач",
      nameLabel: "Имя и фамилия", namePlaceholder: "Ваше имя и фамилия", phoneLabel: "Номер телефона",
      specialtyLabel: "Тип врача / специальность", chooseSpecialty: "Выберите специальность",
      experienceLabel: "Стаж работы (лет)", experiencePlaceholder: "Например, 8",
      colleagueLabel: "Коллега / со-врач (необязательно)", colleagueNamePlaceholder: "Имя",
      colleaguePhonePlaceholder: "Телефон коллеги", bioLabel: "Краткая информация",
      bioPlaceholder: "Ваш опыт и направление работы", authSubmit: "Войти / Зарегистрироваться",
      authHint: "Используйте тот же номер телефона для входа в аккаунт.",
      directoryEyebrow: "КАТАЛОГ ВРАЧЕЙ", hello: "Здравствуйте", seekerIntro: "Найдите подходящего специалиста и свяжитесь с ним.",
      logout: "Выйти", searchDoctors: "Поиск врача", searchHint: "Поиск по специальности, имени, коллеге или телефону.",
      specialtyFilterLabel: "Фильтр по специальности", allSpecialties: "Все специальности",
      doctorSearchLabel: "Поиск по имени, коллеге или телефону",
      doctorSearchPlaceholder: "Имя, коллега или телефон", myMessagesEyebrow: "ПЕРЕПИСКА",
      myMessagesTitle: "Мои сообщения и ответы врачей", doctorCabinet: "КАБИНЕТ ВРАЧА",
      welcome: "Добро пожаловать", doctorIntro: "Ваш профиль и входящие обращения.",
      inboxEyebrow: "ОБРАЩЕНИЯ", inboxTitle: "Входящие сообщения", closeDialog: "Закрыть окно",
      contactDoctor: "ОБРАЩЕНИЕ К ВРАЧУ", sendMessage: "Отправить сообщение", messageLabel: "Текст сообщения",
      messagePlaceholder: "Напишите ваше сообщение...", years: "лет стажа", colleague: "Коллега",
      noColleague: "Не указано", call: "Позвонить", noDoctors: "Врачи по этому фильтру не найдены. Попробуйте другой запрос.",
      noMessages: "У вас пока нет сообщений.", noSentMessages: "Вы пока не отправляли сообщений.",
      noReply: "Ожидается ответ врача.", reply: "Ответ", repliedAt: "Ответ отправлен",
      sentAt: "Отправлено", unread: "Не прочитано", read: "Прочитано", markRead: "Отметить прочитанным",
      markUnread: "Отметить непрочитанным", replyPlaceholder: "Напишите ответ...", sendReply: "Отправить ответ",
      unreadCount: "непрочитанных", messagesCount: "сообщений", noBio: "Информация не указана.",
      authRequired: "Введите имя и номер телефона (не менее 9 цифр).",
      doctorRequired: "Укажите специальность, стаж и краткую информацию.",
      invalidExperience: "Стаж должен быть от 0 до 80 лет.",
      storageError: "Не удалось сохранить данные. Проверьте настройки хранилища браузера.",
      messageRequired: "Введите текст сообщения.", replyRequired: "Введите текст ответа.",
      messageSent: "Сообщение отправлено врачу.", replySent: "Ответ отправлен.",
      readSavedError: "Не удалось сохранить статус сообщения.", dayMode: "Светлая тема", nightMode: "Тёмная тема",
      experience: "Стаж", doctor: "Врач", seeker: "Пациент", sentTo: "Кому"
    }
  };

  const elements = {
    authSection: document.getElementById("auth-section"),
    seekerSection: document.getElementById("seeker-section"),
    doctorSection: document.getElementById("doctor-section"),
    authForm: document.getElementById("auth-form"),
    authRole: document.getElementById("auth-role"),
    doctorFields: document.getElementById("doctor-fields"),
    authSpecialty: document.getElementById("auth-specialty"),
    authExperience: document.getElementById("auth-experience"),
    authColleague: document.getElementById("auth-colleague"),
    authColleaguePhone: document.getElementById("auth-colleague-phone"),
    authBio: document.getElementById("auth-bio"),
    authError: document.getElementById("auth-error"),
    seekerName: document.getElementById("seeker-name"),
    doctorName: document.getElementById("doctor-name"),
    specialtyFilter: document.getElementById("specialty-filter"),
    doctorSearch: document.getElementById("doctor-search"),
    doctorsGrid: document.getElementById("doctors-grid"),
    seekerMessages: document.getElementById("seeker-messages"),
    doctorProfile: document.getElementById("doctor-profile"),
    messagesInbox: document.getElementById("messages-inbox"),
    inboxCount: document.getElementById("inbox-count"),
    modal: document.getElementById("message-modal"),
    modalDoctorName: document.getElementById("modal-doctor-name"),
    messageForm: document.getElementById("message-form"),
    messageText: document.getElementById("message-text"),
    messageError: document.getElementById("message-error"),
    language: document.getElementById("language-select"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),
    toast: document.getElementById("toast")
  };

  let currentUser = null;
  let selectedDoctorId = null;
  let toastTimer;
  let currentLanguage = ["uz", "en", "ru"].includes(localStorage.getItem(LANG_KEY))
    ? localStorage.getItem(LANG_KEY)
    : "uz";
  let currentTheme = localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      console.error(`"${key}" could not be read:`, error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`"${key}" could not be saved:`, error);
      return false;
    }
  }

  function makeId() {
    return window.crypto && typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID()
      : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function t(key) {
    return translations[currentLanguage][key] || translations.uz[key] || key;
  }

  function specialtyName(value) {
    return (specialtyTranslations[value] && specialtyTranslations[value][currentLanguage]) || value || t("doctor");
  }

  function translateStaticContent() {
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("option[data-specialty]").forEach((option) => {
      option.textContent = specialtyName(option.dataset.specialty);
    });
    elements.themeLabel.textContent = t(currentTheme === "dark" ? "dayMode" : "nightMode");
    elements.themeIcon.textContent = currentTheme === "dark" ? "☀" : "☾";
    elements.themeToggle.setAttribute("aria-pressed", String(currentTheme === "dark"));
    document.title = currentLanguage === "en"
      ? "DoctorTop — Find a doctor"
      : currentLanguage === "ru" ? "ShifokorTop — Поиск врача" : "ShifokorTop — Shifokor toping";
    renderApp();
  }

  function applyTheme() {
    document.documentElement.dataset.theme = currentTheme;
    document.querySelector('meta[name="theme-color"]').content = currentTheme === "dark" ? "#101a23" : "#f5f8fc";
  }

  function seedDoctorsIfNeeded() {
    const users = readStorage(USERS_KEY, []);
    if (!Array.isArray(users) || users.length > 0) return;
    writeStorage(USERS_KEY, [
      { id: "sample-doctor-1", role: "doctor", name: "Malika Karimova", phone: "+998 90 111 22 33", specialty: "Kardiolog", experience: 12, colleague: "Aziza Karimova", colleaguePhone: "+998 90 111 22 34", bio: "Yurak-qon tomir kasalliklari bo‘yicha tajribali mutaxassis." },
      { id: "sample-doctor-2", role: "doctor", name: "Jasur Rahimov", phone: "+998 91 222 33 44", specialty: "Stomatolog", experience: 8, colleague: "", colleaguePhone: "", bio: "Zamonaviy diagnostika va og‘riqsiz davolash xizmatlari." },
      { id: "sample-doctor-3", role: "doctor", name: "Dilnoza Sobirova", phone: "+998 93 333 44 55", specialty: "Pediatr", experience: 10, colleague: "", colleaguePhone: "", bio: "Bolalar salomatligi va profilaktikasi bo‘yicha mutaxassis." },
      { id: "sample-doctor-4", role: "doctor", name: "Azizbek Tursunov", phone: "+998 95 444 55 66", specialty: "Nevrolog", experience: 7, colleague: "", colleaguePhone: "", bio: "Asab tizimi kasalliklarini tashxislash va davolash." }
    ]);
  }

  function getUsers() {
    const users = readStorage(USERS_KEY, []);
    return Array.isArray(users) ? users : [];
  }

  function getMessages() {
    const messages = readStorage(MESSAGES_KEY, []);
    return Array.isArray(messages) ? messages : [];
  }

  function setVisible(element, visible) {
    element.hidden = !visible;
  }

  function setError(element, message) {
    element.textContent = message;
    setVisible(element, Boolean(message));
  }

  function makeElement(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    const locale = { uz: "uz-UZ", en: "en-GB", ru: "ru-RU" }[currentLanguage];
    return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(date);
  }

  function phoneHref(phone) {
    return `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;
  }

  function renderApp() {
    setVisible(elements.authSection, !currentUser);
    setVisible(elements.seekerSection, Boolean(currentUser && currentUser.role === "seeker"));
    setVisible(elements.doctorSection, Boolean(currentUser && currentUser.role === "doctor"));
    if (!currentUser) return;
    if (currentUser.role === "seeker") {
      elements.seekerName.textContent = currentUser.name;
      renderDoctors();
      renderSeekerMessages();
    } else {
      elements.doctorName.textContent = currentUser.name;
      renderDoctorProfile();
      renderInbox();
    }
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    setError(elements.authError, "");
    const formData = new FormData(elements.authForm);
    const role = String(formData.get("role") || "");
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const digits = phone.replace(/\D/g, "");

    if (!["seeker", "doctor"].includes(role) || !name || digits.length < 9) {
      setError(elements.authError, t("authRequired"));
      return;
    }

    const users = getUsers();
    const normalizedPhone = digits;
    const existing = users.find((user) =>
      user.role === role && String(user.phone || "").replace(/\D/g, "") === normalizedPhone
    );

    if (existing) {
      currentUser = existing;
    } else {
      const user = { id: makeId(), role, name, phone };
      if (role === "doctor") {
        const specialty = String(formData.get("specialty") || "");
        const experienceValue = String(formData.get("experience") || "");
        const experience = Number(experienceValue);
        const bio = String(formData.get("bio") || "").trim();
        if (!specialties.includes(specialty) || experienceValue === "" || !bio) {
          setError(elements.authError, t("doctorRequired"));
          return;
        }
        if (!Number.isInteger(experience) || experience < 0 || experience > 80) {
          setError(elements.authError, t("invalidExperience"));
          return;
        }
        user.specialty = specialty;
        user.experience = experience;
        user.colleague = String(formData.get("colleague") || "").trim();
        user.colleaguePhone = String(formData.get("colleaguePhone") || "").trim();
        user.bio = bio;
      }
      users.push(user);
      if (!writeStorage(USERS_KEY, users)) {
        setError(elements.authError, t("storageError"));
        return;
      }
      currentUser = user;
    }

    if (!writeStorage(CURRENT_USER_KEY, currentUser)) {
      currentUser = null;
      setError(elements.authError, t("storageError"));
      return;
    }
    elements.authForm.reset();
    updateDoctorFields();
    renderApp();
  }

  function updateDoctorFields() {
    setVisible(elements.doctorFields, elements.authRole.value === "doctor");
  }

  function renderDoctors() {
    const specialty = elements.specialtyFilter.value;
    const query = elements.doctorSearch.value.trim().toLocaleLowerCase();
    const doctors = getUsers().filter((user) => {
      if (user.role !== "doctor") return false;
      const searchTerms = [user.name, user.phone, user.colleague, user.colleaguePhone]
        .join(" ").toLocaleLowerCase();
      return (!specialty || user.specialty === specialty) && (!query || searchTerms.includes(query));
    });

    elements.doctorsGrid.replaceChildren();
    if (!doctors.length) {
      elements.doctorsGrid.append(makeElement("div", "empty-state", t("noDoctors")));
      return;
    }
    doctors.forEach((doctor) => {
      const card = makeElement("article", "panel doctor-card");
      const top = makeElement("div", "doctor-card-top");
      const avatar = makeElement("div", "doctor-avatar", doctor.name.trim().charAt(0).toLocaleUpperCase());
      avatar.setAttribute("aria-hidden", "true");
      const title = makeElement("div", "doctor-card-title");
      title.append(makeElement("h2", "", doctor.name), makeElement("span", "specialty-badge", specialtyName(doctor.specialty)));
      top.append(avatar, title);

      const details = makeElement("div", "doctor-details");
      details.append(
        makeElement("p", "experience-line", `${Number(doctor.experience) || 0} ${t("years")}`),
        makeElement("p", "colleague-line", `${t("colleague")}: ${doctor.colleague || t("noColleague")}${doctor.colleaguePhone ? ` · ${doctor.colleaguePhone}` : ""}`),
        makeElement("p", "doctor-bio", doctor.bio || t("noBio"))
      );
      const phone = makeElement("a", "doctor-phone", doctor.phone);
      phone.href = phoneHref(doctor.phone);
      const button = makeElement("button", "button button-primary button-full", t("sendMessage"));
      button.type = "button";
      button.addEventListener("click", () => openMessageModal(doctor));
      card.append(top, details, phone, button);
      elements.doctorsGrid.append(card);
    });
  }

  function openMessageModal(doctor) {
    selectedDoctorId = doctor.id;
    elements.modalDoctorName.textContent = `${doctor.name} — ${specialtyName(doctor.specialty)}`;
    elements.messageForm.reset();
    setError(elements.messageError, "");
    setVisible(elements.modal, true);
    elements.messageText.focus();
  }

  function closeMessageModal() {
    setVisible(elements.modal, false);
    selectedDoctorId = null;
  }

  function handleMessageSubmit(event) {
    event.preventDefault();
    setError(elements.messageError, "");
    const text = elements.messageText.value.trim();
    if (!currentUser || currentUser.role !== "seeker" || !selectedDoctorId || !text) {
      setError(elements.messageError, t("messageRequired"));
      return;
    }
    const doctor = getUsers().find((user) => user.id === selectedDoctorId && user.role === "doctor");
    if (!doctor) {
      setError(elements.messageError, t("noDoctors"));
      return;
    }
    const messages = getMessages();
    messages.push({
      id: makeId(),
      seekerId: currentUser.id,
      senderName: currentUser.name,
      senderPhone: currentUser.phone,
      doctorId: doctor.id,
      doctorName: doctor.name,
      text,
      createdAt: new Date().toISOString(),
      isRead: false,
      replyText: "",
      repliedAt: null
    });
    if (!writeStorage(MESSAGES_KEY, messages)) {
      setError(elements.messageError, t("storageError"));
      return;
    }
    closeMessageModal();
    renderSeekerMessages();
    showToast(t("messageSent"));
  }

  function renderDoctorProfile() {
    elements.doctorProfile.replaceChildren();
    const avatar = makeElement("div", "profile-avatar", currentUser.name.trim().charAt(0).toLocaleUpperCase());
    avatar.setAttribute("aria-hidden", "true");
    const content = makeElement("div", "profile-content");
    content.append(
      makeElement("span", "specialty-badge", specialtyName(currentUser.specialty)),
      makeElement("h2", "", currentUser.name),
      makeElement("p", "experience-line", `${Number(currentUser.experience) || 0} ${t("years")}`),
      makeElement("p", "colleague-line", `${t("colleague")}: ${currentUser.colleague || t("noColleague")}${currentUser.colleaguePhone ? ` · ${currentUser.colleaguePhone}` : ""}`),
      makeElement("p", "doctor-bio", currentUser.bio || t("noBio"))
    );
    const phone = makeElement("a", "doctor-phone", currentUser.phone);
    phone.href = phoneHref(currentUser.phone);
    elements.doctorProfile.append(avatar, content, phone);
  }

  function renderInbox() {
    const messages = getMessages()
      .filter((message) => message.doctorId === currentUser.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const unreadCount = messages.filter((message) => !message.isRead).length;
    elements.inboxCount.textContent = `${unreadCount} ${t("unreadCount")} · ${messages.length} ${t("messagesCount")}`;
    elements.messagesInbox.replaceChildren();
    if (!messages.length) {
      elements.messagesInbox.append(makeElement("div", "empty-state", t("noMessages")));
      return;
    }

    messages.forEach((message) => {
      const card = makeElement("article", `panel message-card ${message.isRead ? "is-read" : "is-unread"}`);
      const header = makeElement("div", "message-header");
      const sender = makeElement("div", "message-sender");
      sender.append(makeElement("h3", "", message.senderName || "—"));
      const phone = makeElement("a", "message-phone", message.senderPhone || "—");
      phone.href = phoneHref(message.senderPhone);
      sender.append(phone);
      const time = makeElement("time", "message-time", formatDate(message.createdAt));
      time.dateTime = message.createdAt || "";
      header.append(sender, time);

      const text = makeElement("p", "message-text", message.text || "");
      const status = makeElement("span", "read-status", message.isRead ? t("read") : t("unread"));
      const toggle = makeElement("button", "button button-small button-outline", message.isRead ? t("markUnread") : t("markRead"));
      toggle.type = "button";
      toggle.addEventListener("click", () => toggleReadState(message.id));
      const footer = makeElement("div", "message-footer");
      footer.append(status, toggle);

      const replyForm = document.createElement("form");
      replyForm.className = "reply-form";
      const replyInput = document.createElement("textarea");
      replyInput.name = "reply";
      replyInput.rows = 2;
      replyInput.maxLength = 2000;
      replyInput.placeholder = t("replyPlaceholder");
      replyInput.value = message.replyText || "";
      replyInput.required = true;
      const replyButton = makeElement("button", "button button-primary", t("sendReply"));
      replyButton.type = "submit";
      replyForm.append(replyInput, replyButton);
      replyForm.addEventListener("submit", (event) => {
        event.preventDefault();
        saveReply(message.id, replyInput.value);
      });

      card.append(header, text, footer, replyForm);
      elements.messagesInbox.append(card);
    });
  }

  function toggleReadState(messageId) {
    const messages = getMessages();
    const message = messages.find((item) => item.id === messageId && item.doctorId === currentUser.id);
    if (!message) return;
    message.isRead = !message.isRead;
    if (!writeStorage(MESSAGES_KEY, messages)) {
      showToast(t("readSavedError"));
      return;
    }
    renderInbox();
  }

  function saveReply(messageId, replyText) {
    const cleanReply = replyText.trim();
    if (!cleanReply) {
      showToast(t("replyRequired"));
      return;
    }
    const messages = getMessages();
    const message = messages.find((item) => item.id === messageId && item.doctorId === currentUser.id);
    if (!message) return;
    message.replyText = cleanReply;
    message.repliedAt = new Date().toISOString();
    message.isRead = true;
    if (!writeStorage(MESSAGES_KEY, messages)) {
      showToast(t("storageError"));
      return;
    }
    renderInbox();
    showToast(t("replySent"));
  }

  function renderSeekerMessages() {
    const messages = getMessages()
      .filter((message) => message.seekerId === currentUser.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    elements.seekerMessages.replaceChildren();
    if (!messages.length) {
      elements.seekerMessages.append(makeElement("div", "empty-state", t("noSentMessages")));
      return;
    }

    messages.forEach((message) => {
      const card = makeElement("article", `panel message-card seeker-message ${message.replyText ? "has-reply" : ""}`);
      const header = makeElement("div", "message-header");
      header.append(
        makeElement("div", "message-sender", `${t("sentTo")}: ${message.doctorName || t("doctor")}`),
        makeElement("time", "message-time", formatDate(message.createdAt))
      );
      const text = makeElement("p", "message-text", message.text || "");
      const reply = makeElement("div", "doctor-reply");
      reply.append(makeElement("h3", "", `${t("reply")} — ${message.doctorName || t("doctor")}`));
      if (message.replyText) {
        reply.append(
          makeElement("p", "message-text", message.replyText),
          makeElement("time", "message-time", `${t("repliedAt")}: ${formatDate(message.repliedAt)}`)
        );
      } else {
        reply.append(makeElement("p", "muted", t("noReply")));
      }
      card.append(header, text, reply);
      elements.seekerMessages.append(card);
    });
  }

  function logout() {
    currentUser = null;
    selectedDoctorId = null;
    localStorage.removeItem(CURRENT_USER_KEY);
    closeMessageModal();
    elements.authForm.reset();
    updateDoctorFields();
    renderApp();
  }

  function showToast(message) {
    elements.toast.textContent = message;
    setVisible(elements.toast, true);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => setVisible(elements.toast, false), 3200);
  }

  elements.authForm.addEventListener("submit", handleAuthSubmit);
  elements.authRole.addEventListener("change", updateDoctorFields);
  elements.specialtyFilter.addEventListener("change", renderDoctors);
  elements.doctorSearch.addEventListener("input", renderDoctors);
  elements.messageForm.addEventListener("submit", handleMessageSubmit);
  elements.language.addEventListener("change", () => {
    currentLanguage = elements.language.value;
    localStorage.setItem(LANG_KEY, currentLanguage);
    translateStaticContent();
  });
  elements.themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme();
    translateStaticContent();
  });
  document.querySelectorAll("[data-logout]").forEach((button) => button.addEventListener("click", logout));
  document.querySelectorAll("[data-close-modal]").forEach((node) => node.addEventListener("click", closeMessageModal));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !elements.modal.hidden) closeMessageModal();
  });

  elements.language.value = currentLanguage;
  applyTheme();
  seedDoctorsIfNeeded();
  const savedUser = readStorage(CURRENT_USER_KEY, null);
  if (savedUser && ["seeker", "doctor"].includes(savedUser.role)) {
    currentUser = getUsers().find((user) => user.id === savedUser.id) || null;
  }
  updateDoctorFields();
  translateStaticContent();
})();
