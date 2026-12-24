import type { AppLocale } from './LocaleContext';

export interface Translations {
  gate: {
    headingFa: string;
    headingEn: string;
    subtitle: string;
    faTitle: string;
    faMeta: string;
    faDesc: string;
    enTitle: string;
    enMeta: string;
    enDesc: string;
    footerNote: string;
  };
  common: {
    backToHome: string;
    offlineBanner: string;
    closeToast: string;
    installApp: string;
    installIos: string;
    iosTitle: string;
    iosStep1Before: string;
    iosStep1After: string;
    iosStep2Before: string;
    iosStep2After: string;
    gotIt: string;
    on: string;
    off: string;
    cancel: string;
    locked: string;
    completed: string;
    continueBtn: string;
    startBtn: string;
    reset: string;
    clear: string;
    close: string;
    builtByPrefix: string;
    freeOpenSource: string;
  };
  nav: {
    mainNavLabel: string;
    logoAlt: string;
    sandbox: string;
    sandboxLabel: string;
    pomoAria: string;
    pomoTitle: string;
    focusTab: string;
    breakTab: string;
    pauseTimer: string;
    startTimer: string;
    resetTimer: string;
    mixerTitle: string;
    volumeAria: string;
    rainLabel: string;
    lofiAria: string;
    streakTitle: string;
    profileTitle: string;
    profileAria: (xp: number) => string;
    switchLangAria: string;
  };
  landing: {
    heroHeadline: string;
    layoutSwitcherAria: string;
    bento: string;
    classic: string;
    pathsSectionAria: string;
    terminalAria: string;
    noAi: {
      badge: string;
      title: string;
      subtitle: string;
      done: (d: number, t: number) => string;
      idle: (t: number) => string;
      ctaDone: string;
      ctaIdle: string;
    };
    playground: {
      badge: string;
      title: string;
      subtitle: string;
      done: (d: number, t: number) => string;
      idle: (t: number) => string;
      ctaDone: string;
      ctaIdle: string;
    };
    compass: {
      badge: string;
      title: string;
      subtitle: string;
      done: (d: number, t: number) => string;
      idle: (perLang: number) => string;
      ctaDone: string;
      ctaIdle: string;
    };
  };
  vscode: {
    title: string;
    resetFile: (file: string) => string;
    openSandbox: string;
    runAria: (lang: string) => string;
    activityBarAria: string;
    toggleFiles: string;
    toggleTerminal: string;
    toggleVars: string;
    explorerAria: string;
    tabsAria: string;
    editorAria: (lang: string) => string;
    clearOutput: string;
    emptyCodeError: string;
    emptyCodeTip: string;
    terminalReady: string;
    terminalNoOutput: string;
    problemsEmpty: string;
    varsEmpty: string;
    ready: string;
    done: string;
    doneXp: string;
    oneError: string;
  };
  sandbox: {
    title: string;
    subtitle: string;
    closeAria: string;
    samples: string;
    resetSample: string;
    clear: string;
    emptyCodeError: string;
    consoleReady: string;
    consoleNoOutput: string;
    varsTitle: string;
    editorAria: (lang: string) => string;
    templateNames: {
      cafe: string;
      loop: string;
      func: string;
      orderModel: string;
      typedFunc: string;
    };
  };
  dailyQuests: {
    sectionAria: string;
    title: string;
    subtitle: string;
    claimedCount: (done: number, total: number) => string;
    claimedLabel: string;
    claimBtn: (xp: number) => string;
    startBtn: string;
  };
  profile: {
    title: string;
    levelLine: (level: number, title: string) => string;
    closeAria: string;
    maxRank: string;
    xpRemaining: (xp: number, title: string) => string;
    statNoAi: string;
    statPlayground: string;
    statStars: string;
    statLessons: string;
    badgesTitle: string;
    settingsTitle: string;
    settingsDesc: string;
    sfxLabel: (on: boolean) => string;
    exportBtn: string;
    importBtn: string;
    resetBtn: string;
    confirmQuestion: string;
    confirmYes: string;
    importPreview: (xp: number, challenges: number, levels: number) => string;
    applyImport: string;
    invalidBackup: string;
    invalidJson: string;
    importSuccess: string;
    exportSuccess: string;
    resetSuccess: string;
  };
  toasts: {
    rankUpTitle: (level: number) => string;
    rankUpSub: (title: string) => string;
    newBadgeTitle: (title: string) => string;
    challengeSolved: (xp: number) => string;
    playgroundRecord: (stars: number) => string;
    playgroundRecordSub: string;
    playgroundComplete: (xp: number) => string;
    playgroundCompleteSub: (stars: number) => string;
    examPassed: (xp: number) => string;
    examPassedSub: string;
    pomodoroDone: string;
    pomodoroSub: string;
    questReward: (xp: number) => string;
  };
  compass: {
    badge: string;
    title: string;
    subtitle: string;
    backToCoach: string;
    progressLabel: string;
    promptPlaceholder: string;
    generating: string;
    buildBtn: string;
    trackTabsAria: string;
    trackTitle: (label: string) => string;
    deleteCustom: string;
    deleteCustomTitle: string;
    offlineError: string;
    offlineFallbackNotice: string;
    genError: string;
    lockedMsg: (week: number, title: string, prevWeek?: number, prevTitle?: string) => string;
    projectPrefix: string;
    markDone: string;
    practiceInNoAi: string;
  };
  beginner: {
    eyebrow: string;
    heading: string;
    subtext: (bCh: number, bLen: number, aCh: number, aLen: number) => string;
    selectLangAria: string;
    continueAdv: string;
    continueBeg: string;
    startBeg: string;
    advancedLabel: string;
    totalProgress: (done: number, total: number) => string;
    idleLessonsCount: (total: number) => string;
    tierHeadingExam: (tier: string, ch: string) => string;
    tierHeadingLesson: (tier: string, order: number, total: number, title: string) => string;
    beginnerName: string;
    advancedName: string;
    tierProgress: (isAdv: boolean) => string;
    tierSectionAria: string;
    begSub: (chCount: number) => string;
    advSubUnlocked: (chCount: number) => string;
    advSubLocked: string;
    chaptersTitle: (tier: string) => string;
    chaptersHint: string;
    examPassedShort: string;
    examReadyShort: string;
    chapterExamTab: string;
    advUnlockedTitle: (lang: string) => string;
    advUnlockedDesc: (bLen: number, aLen: number) => string;
    enterAdvanced: string;
    allCompleteTitle: (lang: string) => string;
    allCompleteDesc: (bLen: number, aLen: number) => string;
    showHint: string;
    closeHint: string;
    showSolution: string;
    closeSolution: string;
    solutionLabel: (lang: string) => string;
    resetCode: string;
    nextLesson: string;
    startChapterExam: string;
    prevLesson: string;
    nextLessonWithTitle: (title: string) => string;
    reviewExam: string;
    takeExam: string;
    editorAria: (order: number) => string;
  };
  exam: {
    backToLessons: string;
    badge: string;
    passedBadge: string;
    pendingBadge: string;
    victoryTitle: (ch: string) => string;
    victoryNext: string;
    victoryAdv: string;
    victoryDone: string;
    enterNextCh: string;
    enterAdv: string;
    enterRoadmap: string;
    part1Title: (n: number) => string;
    selectedCount: (done: number, total: number) => string;
    correctExplain: (txt: string) => string;
    wrongExplain: (topic: string) => string;
    part2Title: (lang: string) => string;
    noAnswerBadge: string;
    exampleLabel: string;
    editorAria: (ch: string) => string;
    resetBtn: string;
    submitBtn: string;
    resultTitle: string;
    test1: string;
    test2: string;
    readyDetail: string;
    initialPrompt: (n: number) => string;
    allPassedMsg: (n: number) => string;
    nonePassedMsg: (c: number, n: number) => string;
    codeOnlyMsg: (c: number, n: number) => string;
    theoryOnlyMsg: (n: number) => string;
  };
  playground: {
    badge: (count: number) => string;
    subtitle: (maxRepeat: number) => string;
    starsLabel: string;
    chaptersAria: string;
    levelsAria: string;
    goToCurrent: string;
    targetOptimal: (opt: number, steps: number) => string;
    fuelAria: string;
    rocketAria: string;
    nextLevel: string;
    paletteTitle: string;
    loadHint: string;
    emptyBlocks: string;
    liveCodePlaceholder: string;
    resetBtn: string;
    clearBtn: string;
    speedAria: string;
    runBtn: string;
    initialTip: string;
    readyMsg: string;
    needOneBlock: string;
    runningMsg: string;
    hintLoaded: string;
    winMsg: (stars: number, xp: number) => string;
    missingFuel: (rem: number) => string;
    crashMsg: string;
    lockedSector: (sector: string, prevTitle: string) => string;
    lockedLevel: (nextTitle: string, prevTitle?: string) => string;
    collectFuel: string;
    ifFuelCollect: string;
  };
  noAi: {
    rulesBtn: string;
    chooseModeAria: string;
    chooseModeTitle: string;
    rule1Title: string;
    rule1Desc: string;
    rule2Title: string;
    rule2Desc: string;
    rule3Title: string;
    rule3Desc: string;
    switchModeAria: string;
    backToModes: string;
    searchPlaceholder: string;
    emptyFilter: string;
    listAria: string;
    ideAria: string;
    langSelectAria: string;
    bugBanner: string;
    interviewBanner: string;
    interviewLocked: string;
    hintBtnOpen: string;
    hintBtnClose: string;
    unlockSolutionMsg: string;
    customInputPlaceholderAria: string;
  };
}

export const TRANSLATIONS: Record<AppLocale, Translations> = {
  fa: {
    gate: {
      headingFa: 'زبان خود را انتخاب کنید',
      headingEn: 'Choose your language',
      subtitle: 'هر زمان از نوار بالا می‌توانید زبان را تغییر دهید · You can switch anytime from the top bar',
      faTitle: 'فارسی',
      faMeta: 'FA · RTL',
      faDesc: 'رابط کاربری راست‌به‌چپ با راهنما و آموزش‌های فارسی',
      enTitle: 'English',
      enMeta: 'EN · LTR',
      enDesc: 'Left-to-right English interface, hints, quests & code lab',
      footerNote: 'Your coding progress is saved privately on this device',
    },
    common: {
      backToHome: 'بازگشت به GODWAP',
      offlineBanner: 'حالت آفلاین — تمام چالش‌ها و کدها در دسترس هستند',
      closeToast: 'بستن اعلان',
      installApp: 'نصب اپ',
      installIos: 'نصب iOS',
      iosTitle: 'نصب GODWAP روی آیفون و آیپد',
      iosStep1Before: '۱. در نوار مرورگر Safari دکمه ',
      iosStep1After: ' را بزنید.',
      iosStep2Before: '۲. گزینه ',
      iosStep2After: ' را انتخاب کنید.',
      gotIt: 'متوجه شدم',
      on: 'روشن',
      off: 'خاموش',
      cancel: 'لغو',
      locked: 'قفل',
      completed: 'تکمیل شد',
      continueBtn: 'ادامه',
      startBtn: 'شروع',
      reset: 'بازنشانی',
      clear: 'پاک کردن',
      close: 'بستن',
      builtByPrefix: 'ساخته‌شده توسط',
      freeOpenSource: 'رایگان و متن‌باز برای همه پلتفرم‌ها',
    },
    nav: {
      mainNavLabel: 'ناوبری اصلی',
      logoAlt: 'لوگوی GODWAP',
      sandbox: 'آزمایشگاه',
      sandboxLabel: 'آزمایشگاه آزاد کد',
      pomoAria: 'تایمر تمرکز پومودورو و تنظیم صدا',
      pomoTitle: 'تایمر کافه (پومودورو)',
      focusTab: 'تمرکز (۲۵د)',
      breakTab: 'استراحت (۵د)',
      pauseTimer: 'توقف تایمر',
      startTimer: 'شروع تایمر',
      resetTimer: 'ریست تایمر',
      mixerTitle: 'میکسر صدای کافه',
      volumeAria: 'تنظیم بلندی صدای Lo-Fi',
      rainLabel: 'صدای باران ملایم',
      lofiAria: 'پخش یا توقف رادیو Lo-Fi',
      streakTitle: 'زنجیره فعالیت روزانه',
      profileTitle: 'پروفایل پیشرفت، مدال‌ها و پشتیبان‌گیری',
      profileAria: (xp) => `پروفایل پیشرفت — ${xp} XP`,
      switchLangAria: 'تغییر زبان برنامه (فارسی / انگلیسی)',
    },
    landing: {
      heroHeadline: 'وایب‌ت چیه؟ مسیرت رو انتخاب کن',
      layoutSwitcherAria: 'تغییر چیدمان صفحه اصلی',
      bento: 'بنتو گرید',
      classic: 'کلاسیک ۳ ستونه',
      pathsSectionAria: 'مسیرهای یادگیری',
      terminalAria: 'ویرایشگر تعاملی VS Code',
      noAi: {
        badge: 'No-AI',
        title: 'باشگاه کد خالص',
        subtitle: 'چالش‌های دستی بدون هوش مصنوعی',
        done: (d, t) => `حل‌شده: ${d} از ${t}`,
        idle: (t) => `${t} چالش و پروژه واقعی`,
        ctaDone: 'ادامه',
        ctaIdle: 'شروع',
      },
      playground: {
        badge: 'از صفر',
        title: 'زمین بازی',
        subtitle: 'یادگیری با بازی و انیمیشن',
        done: (d, t) => `تکمیل‌شده: ${d} از ${t}`,
        idle: (t) => `${t} مرحله بازی‌محور`,
        ctaDone: 'ادامه بازی',
        ctaIdle: 'بازی کن',
      },
      compass: {
        badge: 'مسیر ۸۰/۲۰',
        title: 'کیمیاگر زبان',
        subtitle: 'از صفر مطلق تا پیشرفته',
        done: (d, t) => `گذرانده: ${d} از ${t} درس`,
        idle: (perLang) => `${perLang} درس برای هر زبان (۲ مقطع)`,
        ctaDone: 'ادامه یادگیری',
        ctaIdle: 'شروع یادگیری',
      },
    },
    vscode: {
      title: 'GODWAP — VS Code',
      resetFile: (file) => `بازنشانی فایل ${file}`,
      openSandbox: 'باز کردن آزمایشگاه تمام‌صفحه',
      runAria: (lang) => `اجرای کد ${lang}`,
      activityBarAria: 'نوار ابزار VS Code',
      toggleFiles: 'نمایش یا مخفی کردن فایل‌ها',
      toggleTerminal: 'نمایش ترمینال خروجی',
      toggleVars: 'نمایش متغیرهای حافظه',
      explorerAria: 'فایل‌های پروژه',
      tabsAria: 'زبان‌های ویرایشگر VS Code',
      editorAria: (lang) => `ویرایشگر VS Code برای ${lang}`,
      clearOutput: 'پاک کردن خروجی ترمینال',
      emptyCodeError: 'کدی برای اجرا نوشته نشده است.',
      emptyCodeTip: 'ابتدا چند خط کد در ویرایشگر بنویس و دوباره Run را بزن.',
      terminalReady: 'زبان را از تب‌های بالا انتخاب کن، کد را ویرایش کن و Run بزن.',
      terminalNoOutput: 'کد بدون خطا اجرا شد (خروجی چاپ‌شده‌ای نداشت).',
      problemsEmpty: 'خطایی وجود ندارد.',
      varsEmpty: 'پس از اجرای کد، متغیرهای حافظه اینجا نمایش داده می‌شوند.',
      ready: 'Ready',
      done: 'Done',
      doneXp: 'Done · +25 XP',
      oneError: '1 Error',
    },
    sandbox: {
      title: 'آزمایشگاه آزاد کد',
      subtitle: 'تمرین و تست آفلاین با Ctrl+Enter — پیش‌نویس‌ها خودکار ذخیره می‌شوند.',
      closeAria: 'بستن آزمایشگاه',
      samples: 'نمونه‌ها:',
      resetSample: 'ریست نمونه',
      clear: 'پاک کردن',
      emptyCodeError: 'کدی برای اجرا نوشته نشده است.',
      consoleReady: 'کد دلخواهت را بنویس و دکمه Run Code (یا Ctrl+Enter) را بزن تا خروجی اینجا نمایش داده شود.',
      consoleNoOutput: 'کد بدون خطا اجرا شد (خروجی چاپ‌شده‌ای نداشت).',
      varsTitle: 'متغیرهای حافظه',
      editorAria: (lang) => `ویرایشگر آزمایشگاه ${lang}`,
      templateNames: {
        cafe: 'منوی کافه',
        loop: 'حلقه و شرط',
        func: 'تابع ساده',
        orderModel: 'مدل سفارش',
        typedFunc: 'تابع تایپ‌دار',
      },
    },
    dailyQuests: {
      sectionAria: 'مأموریت‌های روزانه',
      title: 'مأموریت‌های امروز',
      subtitle: 'هر سه مأموریت را انجام بده و XP جایزه بگیر.',
      claimedCount: (done, total) => `${done} / ${total} Claimed`,
      claimedLabel: 'جایزه دریافت شد',
      claimBtn: (xp) => `دریافت جایزه (+${xp} XP)`,
      startBtn: 'شروع مأموریت',
    },
    profile: {
      title: 'پروفایل پیشرفت و مدال‌ها',
      levelLine: (level, title) => `سطح ${level} — ${title}`,
      closeAria: 'بستن پروفایل',
      maxRank: 'بالاترین رتبه GODWAP!',
      xpRemaining: (xp, title) => `(${xp} XP تا «${title}»)`,
      statNoAi: 'باشگاه کد خالص',
      statPlayground: 'زمین بازی',
      statStars: 'ستاره‌های بازی',
      statLessons: 'درس‌های کیمیاگر',
      badgesTitle: 'مدال‌ها و دستاوردها',
      settingsTitle: 'تنظیمات و پشتیبان‌گیری آفلاین',
      settingsDesc: 'پیشرفتت روی این دستگاه ذخیره می‌شود؛ برای انتقال به سیستم دیگر فایل JSON بگیر.',
      sfxLabel: (on) => `افکت‌های صوتی: ${on ? 'روشن' : 'خاموش'}`,
      exportBtn: 'خروجی پشتیبان (JSON)',
      importBtn: 'بازیابی از فایل',
      resetBtn: 'شروع از صفر',
      confirmQuestion: 'مطمئنی؟',
      confirmYes: 'بله، پاک کن',
      importPreview: (xp, ch, lv) =>
        `فایل معتبر یافت شد: ${xp} XP، ${ch} چالش، ${lv} مرحله بازی. جایگزین شود؟`,
      applyImport: 'اعمال پشتیبان',
      invalidBackup: 'فایل پشتیبان نامعتبر است.',
      invalidJson: 'فایل انتخاب‌شده JSON معتبر نیست.',
      importSuccess: 'پشتیبان با موفقیت بازیابی شد!',
      exportSuccess: 'فایل پشتیبان JSON دانلود شد.',
      resetSuccess: 'تمام پیشرفت‌ها پاکسازی شد.',
    },
    toasts: {
      rankUpTitle: (level) => `ارتقاء به سطح ${level}!`,
      rankUpSub: (title) => `عنوان جدید تو: «${title}»`,
      newBadgeTitle: (title) => `مدال جدید: ${title}`,
      challengeSolved: (xp) => `چالش با موفقیت حل شد! (\u2066+${xp} XP\u2069)`,
      playgroundRecord: (stars) => `رکورد جدید: ${stars} ستاره!`,
      playgroundRecordSub: 'مسیر بهینه‌تری برای این مرحله پیدا کردی.',
      playgroundComplete: (xp) => `مرحله تکمیل شد! (\u2066+${xp} XP\u2069)`,
      playgroundCompleteSub: (stars) => `امتیاز شما: ${stars} از ۳ ستاره`,
      examPassed: (xp) => `امتحان پایان فصل قبول شد! (\u2066+${xp} XP\u2069)`,
      examPassedSub: 'فصل بعدی مسیر یادگیری برای تو باز شد.',
      pomodoroDone: 'جلسه تمرکز کامل شد! (\u2066+15 XP\u2069)',
      pomodoroSub: 'وقت یک استراحت ۵ دقیقه‌ای است.',
      questReward: (xp) => `جایزه مأموریت روزانه (\u2066+${xp} XP\u2069)`,
    },
    compass: {
      badge: 'کیمیاگر زبان',
      title: 'کیمیاگر زبان — نقشه راه و آموزش صفر تا قهرمان',
      subtitle: 'برای تسلط سریع روی ۲۰٪ مفاهیم کلیدی، هدف یادگیری‌ات را بنویس یا از یکی از مسیرهای آماده ۶ هفته‌ای استفاده کن.',
      backToCoach: 'بازگشت به آموزش صفر تا صد',
      progressLabel: 'پیشرفت مسیر:',
      promptPlaceholder: 'مثلاً: می‌خواهم در ۶ هفته بک‌اند با Go یا اپلیکیشن موبایل با Flutter یاد بگیرم...',
      generating: 'در حال طراحی...',
      buildBtn: 'ساخت نقشه ۸۰/۲۰',
      trackTabsAria: 'انتخاب زبان یا مهارت',
      trackTitle: (label) => `مسیر تسلط ${label}`,
      deleteCustom: 'حذف',
      deleteCustomTitle: 'حذف نقشه سفارشی',
      offlineError: 'اتصال به سرور برقرار نشد — در حالت آفلاین می‌توانی از ۶ مسیر آماده زیر استفاده کنی.',
      offlineFallbackNotice: 'سرور هوش مصنوعی در دسترس نبود؛ این نقشه‌ی راه ۶ هفته‌ای به‌صورت محلی با قالب ۸۰/۲۰ ساخته شد و روی دستگاهت ذخیره می‌شود.',
      genError: 'امکان ساخت نقشه هوشمند در حال حاضر وجود ندارد.',
      lockedMsg: (w, t, pw, pt) =>
        pw && pt
          ? `هفته ${w} («${t}») قفل است — ابتدا هفته ${pw} («${pt}») را تکمیل کن.`
          : `هفته ${w} هنوز قفل است.`,
      projectPrefix: 'پروژه:',
      markDone: 'ثبت انجام',
      practiceInNoAi: 'تمرین کدنویسی مرتبط در باشگاه کد خالص',
    },
    beginner: {
      eyebrow: 'کیمیاگر زبان — آکادمی ۵ زبانه',
      heading: 'زبان موردنظرت را انتخاب کن',
      subtext: (bCh, bLen, aCh, aLen) =>
        `هر زبان شامل دو مقطع فصل‌بندی‌شده است: در مقطع مقدماتی (${bCh} فصل • ${bLen} درس) و پیشرفته (${aCh} فصل • ${aLen} درس)، دروس پله‌پله باز می‌شوند و پایان هر فصل با یک امتحان مفهومی و کدنویسی ارزیابی می‌شود تا فصل بعدی و سپس مقطع پیشرفته باز شوند.`,
      selectLangAria: 'انتخاب زبان برای شروع از صفر',
      continueAdv: 'ادامه مقطع پیشرفته',
      continueBeg: 'ادامه مقطع مقدماتی',
      startBeg: 'شروع از مقطع مقدماتی',
      advancedLabel: 'پیشرفته',
      totalProgress: (d, t) => `کل پیشرفت: ${d} از ${t} درس`,
      idleLessonsCount: (t) => `${t} درس تعاملی در ۲ مقطع`,
      tierHeadingExam: (tier, ch) => `${tier} — امتحان ${ch}`,
      tierHeadingLesson: (tier, order, total, title) => `${tier} — درس ${order} از ${total}: ${title}`,
      beginnerName: 'مقطع مقدماتی',
      advancedName: 'مقطع پیشرفته',
      tierProgress: (isAdv) => (isAdv ? 'پیشرفت پیشرفته:' : 'پیشرفت مقدماتی:'),
      tierSectionAria: 'انتخاب مقطع آموزشی',
      begSub: (c) => `${c} فصل پله‌پله + امتحان پایان فصل`,
      advSubUnlocked: (c) => `${c} فصل تخصصی + امتحان پایان فصل`,
      advSubLocked: 'تکمیل ۵ فصل و امتحانات پایان فصل مقدماتی',
      chaptersTitle: (tier) => `فصل‌های ${tier} (با امتحان پایان فصل)`,
      chaptersHint: 'با قبولی در امتحان هر فصل، فصل بعدی باز می‌شود',
      examPassedShort: 'امتحان ✓',
      examReadyShort: 'امتحان آماده',
      chapterExamTab: 'امتحان پایان فصل',
      advUnlockedTitle: (lang) => `مقطع پیشرفته ${lang} باز شد!`,
      advUnlockedDesc: (bLen, aLen) =>
        `تمام ${bLen} درس و ۵ امتحان فصل مقطع مقدماتی را کامل کردی! حالا می‌توانی وارد ${aLen} درس پیشرفته شوی یا مستقیماً سراغ مسیر تسلط ۸۰/۲۰ بروی.`,
      enterAdvanced: 'ورود به مقطع پیشرفته',
      allCompleteTitle: (lang) => `تبریک! هر دو مقطع ${lang} را با تمام امتحانات کامل کردی!`,
      allCompleteDesc: (bLen, aLen) =>
        `هم مقدماتی (${bLen}/${bLen}) و هم پیشرفته (${aLen}/${aLen}) با قبولی در تمام امتحانات فصل پایان یافت. حالا برای چالش‌های واقعی «باشگاه کد خالص» و «مسیر تسلط ۸۰/۲۰» آماده‌ای.`,
      showHint: 'راهنما',
      closeHint: 'بستن راهنما',
      showSolution: 'پاسخ کامل',
      closeSolution: 'بستن پاسخ',
      solutionLabel: (lang) => `پاسخ نمونه (${lang}):`,
      resetCode: 'بازنشانی کد',
      nextLesson: 'درس بعدی',
      startChapterExam: 'شروع امتحان پایان فصل',
      prevLesson: 'درس قبلی',
      nextLessonWithTitle: (t) => `درس بعدی: ${t}`,
      reviewExam: 'مرور امتحان پایان فصل',
      takeExam: 'امتحان پایان فصل',
      editorAria: (order) => `ویرایشگر تمرین درس ${order}`,
    },
    exam: {
      backToLessons: 'بازگشت به دروس فصل',
      badge: 'ارزیابی پایان فصل • بدون کد آماده',
      passedBadge: 'قبول‌شده',
      pendingBadge: 'در انتظار قبولی',
      victoryTitle: (ch) => `امتحان ${ch} با موفقیت پاس شد!`,
      victoryNext: 'تمام مفاهیم این فصل تثبیت شد و فصل بعدی همین الان برایت باز شده است.',
      victoryAdv: 'فوق‌العاده! تمام مقطع مقدماتی با موفقیت تمام شد و مقطع پیشرفته باز شد.',
      victoryDone: 'تبریک! هر دو مقطع زبان را با تمام امتحانات پایان فصل به پایان رساندی.',
      enterNextCh: 'ورود به فصل بعدی',
      enterAdv: 'ورود به مقطع پیشرفته',
      enterRoadmap: 'ورود به مسیر تسلط ۸۰/۲۰',
      part1Title: (n) => `بخش ۱ — سؤالات مفهومی (${n} سؤال)`,
      selectedCount: (d, t) => `${d}/${t} انتخاب‌شده`,
      correctExplain: (txt) => `✓ درست است — ${txt}`,
      wrongExplain: (topic) => `✕ نادرست یا بی‌پاسخ — موضوع پیشنهادی برای مرور: ${topic}`,
      part2Title: (lang) => `بخش ۲ — آزمون کدنویسی ترکیبی (${lang})`,
      noAnswerBadge: 'بدون پاسخ آماده',
      exampleLabel: 'نمونه:',
      editorAria: (ch) => `ویرایشگر امتحان ${ch}`,
      resetBtn: 'بازنشانی الگو',
      submitBtn: 'ثبت و تصحیح امتحان فصل',
      resultTitle: 'نتیجه تصحیح امتحان عملی',
      test1: 'تست اول امتحان',
      test2: 'تست دوم امتحان',
      readyDetail: 'آماده تصحیح',
      initialPrompt: (n) => `هر ${n} سؤال تئوری را پاسخ بده و کد بالا را بنویس؛ سپس روی «ثبت و تصحیح امتحان فصل» بزن.`,
      allPassedMsg: (n) => `عالی! هم تمام ${n} سؤال مفهومی درست بود و هم کد عملی تمام تست‌ها را پاس کرد.`,
      nonePassedMsg: (c, n) => `تئوری: ${c} از ${n} درست · کد عملی هنوز تمام تست‌ها را پاس نکرده است.`,
      codeOnlyMsg: (c, n) => `کد عملی عالی بود و پاس شد! اما در بخش تئوری ${c} از ${n} درست زدی — موارد علامت‌خورده را بازبینی کن.`,
      theoryOnlyMsg: (n) => `تمام سؤالات تئوری (${n}/${n}) درست بود! حالا کد عملی را طوری اصلاح کن که همه تست‌ها PASS شوند.`,
    },
    playground: {
      badge: (c) => `${c} مرحله در ۴ فصل تا مدار کهکشانی`,
      subtitle: (m) => `با بلوک‌های حرکت، حلقه تکرار تا ×${m} و شرط، مسیر بهینه را بساز و در هر مرحله تا ۳ ستاره بگیر.`,
      starsLabel: 'ستاره‌ها:',
      chaptersAria: 'فصل‌های زمین بازی',
      levelsAria: 'انتخاب مرحله در فصل انتخاب‌شده',
      goToCurrent: 'رفتن به مرحله باز فعلی',
      targetOptimal: (opt, steps) => `هدف ۳ ستاره: حداکثر ${opt} بلوک · گام: ${steps}`,
      fuelAria: 'کپسول سوخت',
      rocketAria: 'موشک',
      nextLevel: 'مرحله بعدی',
      paletteTitle: 'پالت بلوک‌های منطقی',
      loadHint: 'بارگذاری راهنما',
      emptyBlocks: 'بلوکی انتخاب نشده — از پالت بالا اضافه کن.',
      liveCodePlaceholder: '# بلوک‌ها اینجا به کد واقعی تبدیل می‌شوند...',
      resetBtn: 'شروع دوباره',
      clearBtn: 'پاک کردن',
      speedAria: 'سرعت اجرا',
      runBtn: 'اجرای موشک',
      initialTip: 'بلوک‌ها را اضافه کن، برای تکرار روی عدد ×1 بزن و کد معادلش را ببین.',
      readyMsg: 'آماده اجرا از نقطه شروع.',
      needOneBlock: 'ابتدا حداقل یک بلوک به صف اضافه کن.',
      runningMsg: 'موشک در حال اجرای برنامه است...',
      hintLoaded: 'چیدمان پیشنهادی بارگذاری شد — حالا اجرا را بزن!',
      winMsg: (s, xp) => `عالی! تمام سوخت‌ها جمع شد و موشک به سکو رسید (${s} ستاره از ۳ — \u2066+${xp} XP\u2069)`,
      missingFuel: (rem) => `به سکو رسیدی اما هنوز ${rem} کپسول سوخت جا مانده!`,
      crashMsg: 'برخورد با شهاب‌سنگ! یک راه دیگر امتحان کن.',
      lockedSector: (s, p) => `«${s}» هنوز قفل است — ابتدا باید مرحله قبلی («${p}») را با موفقیت تکمیل کنی.`,
      lockedLevel: (n, p) => (p ? `مرحله «${n}» قفل است — ابتدا باید «${p}» را پشت سر بگذاری.` : `مرحله «${n}» هنوز قفل است.`),
      collectFuel: 'برداشت سوخت',
      ifFuelCollect: 'اگر سوخت بود بردار',
    },
    noAi: {
      rulesBtn: 'راهنمای قواعد باشگاه',
      chooseModeAria: 'انتخاب مسیر تمرین کدنویسی',
      chooseModeTitle: 'مسیر حل مسئله را متناسب با هدفت انتخاب کن',
      rule1Title: '۱. ویرایشگر سفید + حالت مصاحبه',
      rule1Desc: 'مسیرهای کدنویسی با ویرایشگر خالی (و شکار باگ با کد خراب اولیه) شروع می‌شوند؛ در حالت مصاحبه راهنماها نیز قفل می‌شوند.',
      rule2Title: '۲. راهنمایی پلکانی + الگوی مشابه',
      rule2Desc: 'هر زمان گیر کردی می‌توانی یک گام جلوتر راهنمایی بگیری یا الگوی مشابه را ببینی.',
      rule3Title: '۳. باز شدن راه‌حل تمیز پس از موفقیت',
      rule3Desc: 'پس از پاس کردن تمام تست‌ها، راه‌حل استاندارد برای مقایسه باز می‌شود.',
      switchModeAria: 'تغییر بین شاخه‌های باشگاه کد خالص',
      backToModes: 'بازگشت به انتخاب مسیرهای باشگاه',
      searchPlaceholder: 'جستجو در عنوان سوال...',
      emptyFilter: 'سوالی با این فیلتر پیدا نشد.',
      listAria: 'فهرست سوالات کدنویسی',
      ideAria: 'محیط کدنویسی بدون هوش مصنوعی',
      langSelectAria: 'انتخاب زبان ویرایشگر',
      bugBanner: 'آزمایشگاه شکار باگ: کد خراب اولیه به‌صورت خودکار در ویرایشگر بارگذاری شده است. با اجرای تست‌ها خطا را شکار کن و کد را اصلاح کن.',
      interviewBanner: 'حالت مصاحبه زمان‌دار فعال است — درس‌نامه، راهنماهای پلکانی، الگوی مشابه و درج اسکلت تا پایان این حالت قفل شده‌اند.',
      interviewLocked: 'ابزارهای کمکی در حالت مصاحبه قفل هستند',
      hintBtnOpen: 'راهنما و حالات مرزی (گام ۱)',
      hintBtnClose: 'بستن راهنما',
      unlockSolutionMsg: 'ابتدا چالش را حل کن تا راه‌حل تمیز باز شود',
      customInputPlaceholderAria: 'ورودی JSON دلخواه برای تست تابع',
    },
  },
  en: {
    gate: {
      headingFa: 'زبان خود را انتخاب کنید',
      headingEn: 'Choose your language',
      subtitle: 'You can switch anytime from the top bar · هر زمان از نوار بالا قابل تغییر است',
      faTitle: 'فارسی',
      faMeta: 'FA · RTL',
      faDesc: 'رابط کاربری راست‌به‌چپ با راهنما و آموزش‌های فارسی',
      enTitle: 'English',
      enMeta: 'EN · LTR',
      enDesc: 'Left-to-right English interface, hints, quests & code lab',
      footerNote: 'Your coding progress is saved privately on this device',
    },
    common: {
      backToHome: 'Back to GODWAP',
      offlineBanner: 'Offline mode — all challenges and runners work locally',
      closeToast: 'Dismiss notification',
      installApp: 'Install App',
      installIos: 'Install iOS',
      iosTitle: 'Install GODWAP on iPhone & iPad',
      iosStep1Before: '1. Tap the ',
      iosStep1After: ' button in Safari.',
      iosStep2Before: '2. Choose ',
      iosStep2After: '.',
      gotIt: 'Got it',
      on: 'On',
      off: 'Off',
      cancel: 'Cancel',
      locked: 'Locked',
      completed: 'Completed',
      continueBtn: 'Continue',
      startBtn: 'Start',
      reset: 'Reset',
      clear: 'Clear',
      close: 'Close',
      builtByPrefix: 'Built by',
      freeOpenSource: 'Free & Open Source across all platforms',
    },
    nav: {
      mainNavLabel: 'Main navigation',
      logoAlt: 'GODWAP Logo',
      sandbox: 'Sandbox',
      sandboxLabel: 'Open Code Sandbox',
      pomoAria: 'Pomodoro focus timer and sound mixer',
      pomoTitle: 'Café Timer (Pomodoro)',
      focusTab: 'Focus (25m)',
      breakTab: 'Break (5m)',
      pauseTimer: 'Pause timer',
      startTimer: 'Start timer',
      resetTimer: 'Reset timer',
      mixerTitle: 'Café Sound Mixer',
      volumeAria: 'Lo-Fi volume level',
      rainLabel: 'Gentle Rain',
      lofiAria: 'Toggle Lo-Fi radio',
      streakTitle: 'Daily activity streak',
      profileTitle: 'Progress profile, badges & backup',
      profileAria: (xp) => `Progress profile — ${xp} XP`,
      switchLangAria: 'Switch app language (English / Persian)',
    },
    landing: {
      heroHeadline: "What's your vibe? Pick your path",
      layoutSwitcherAria: 'Switch home layout',
      bento: 'Bento Grid',
      classic: 'Classic 3-Column',
      pathsSectionAria: 'Learning paths',
      terminalAria: 'Interactive VS Code editor',
      noAi: {
        badge: 'No-AI',
        title: 'Pure Code Club',
        subtitle: 'Hands-on challenges without AI',
        done: (d, t) => `Solved: ${d} of ${t}`,
        idle: (t) => `${t} real challenges & projects`,
        ctaDone: 'Continue',
        ctaIdle: 'Start',
      },
      playground: {
        badge: 'From Zero',
        title: 'Playground',
        subtitle: 'Learn with logic blocks & motion',
        done: (d, t) => `Completed: ${d} of ${t}`,
        idle: (t) => `${t} interactive levels`,
        ctaDone: 'Keep Playing',
        ctaIdle: 'Play Now',
      },
      compass: {
        badge: '80/20 Path',
        title: 'Language Alchemist',
        subtitle: 'From absolute zero to advanced',
        done: (d, t) => `Completed: ${d} of ${t} lessons`,
        idle: (perLang) => `${perLang} lessons per language (2 tiers)`,
        ctaDone: 'Continue Learning',
        ctaIdle: 'Start Learning',
      },
    },
    vscode: {
      title: 'GODWAP — VS Code',
      resetFile: (file) => `Reset ${file}`,
      openSandbox: 'Open full-screen Sandbox',
      runAria: (lang) => `Run ${lang} code`,
      activityBarAria: 'VS Code activity bar',
      toggleFiles: 'Toggle Explorer sidebar',
      toggleTerminal: 'Show output terminal',
      toggleVars: 'Show memory variables',
      explorerAria: 'Project files',
      tabsAria: 'VS Code language tabs',
      editorAria: (lang) => `VS Code editor for ${lang}`,
      clearOutput: 'Clear terminal output',
      emptyCodeError: 'No code to execute.',
      emptyCodeTip: 'Write a few lines of code in the editor and press Run again.',
      terminalReady: 'Pick a language tab above, edit the code, and hit Run.',
      terminalNoOutput: 'Executed without errors (no printed output).',
      problemsEmpty: 'No problems detected.',
      varsEmpty: 'Run your code to inspect live variables here.',
      ready: 'Ready',
      done: 'Done',
      doneXp: 'Done · +25 XP',
      oneError: '1 Error',
    },
    sandbox: {
      title: 'Free Code Sandbox',
      subtitle: 'Offline practice & testing with Ctrl+Enter — drafts auto-save locally.',
      closeAria: 'Close Sandbox',
      samples: 'Samples:',
      resetSample: 'Reset sample',
      clear: 'Clear',
      emptyCodeError: 'No code to execute.',
      consoleReady: 'Write any code and click Run Code (or press Ctrl+Enter) to see output here.',
      consoleNoOutput: 'Executed without errors (no printed output).',
      varsTitle: 'Memory Variables',
      editorAria: (lang) => `${lang} sandbox editor`,
      templateNames: {
        cafe: 'Café Menu',
        loop: 'Loops & If',
        func: 'Simple Function',
        orderModel: 'Order Model',
        typedFunc: 'Typed Function',
      },
    },
    dailyQuests: {
      sectionAria: 'Daily Quests',
      title: "Today's Quests",
      subtitle: 'Complete all three daily quests to earn bonus XP.',
      claimedCount: (done, total) => `${done} / ${total} Claimed`,
      claimedLabel: 'Reward Claimed',
      claimBtn: (xp) => `Claim Reward (+${xp} XP)`,
      startBtn: 'Start Quest',
    },
    profile: {
      title: 'Progress Profile & Badges',
      levelLine: (level, title) => `Level ${level} — ${title}`,
      closeAria: 'Close profile',
      maxRank: 'Max GODWAP rank!',
      xpRemaining: (xp, title) => `(${xp} XP to "${title}")`,
      statNoAi: 'Pure Code Club',
      statPlayground: 'Playground',
      statStars: 'Total Stars',
      statLessons: 'Alchemist Lessons',
      badgesTitle: 'Badges & Achievements',
      settingsTitle: 'Settings & Offline Backup',
      settingsDesc: 'Your progress stays on this device; export a JSON backup to move it anywhere.',
      sfxLabel: (on) => `Sound Effects: ${on ? 'On' : 'Off'}`,
      exportBtn: 'Export Backup (JSON)',
      importBtn: 'Restore Backup',
      resetBtn: 'Reset Progress',
      confirmQuestion: 'Are you sure?',
      confirmYes: 'Yes, Reset',
      importPreview: (xp, ch, lv) =>
        `Valid backup found: ${xp} XP, ${ch} challenges, ${lv} playground levels. Replace current data?`,
      applyImport: 'Apply Backup',
      invalidBackup: 'Invalid backup file format.',
      invalidJson: 'Selected file is not valid JSON.',
      importSuccess: 'Backup restored successfully!',
      exportSuccess: 'JSON backup downloaded.',
      resetSuccess: 'All progress has been reset.',
    },
    toasts: {
      rankUpTitle: (level) => `Leveled up to Level ${level}!`,
      rankUpSub: (title) => `New rank: "${title}"`,
      newBadgeTitle: (title) => `New Badge: ${title}`,
      challengeSolved: (xp) => `Challenge solved! (+${xp} XP)`,
      playgroundRecord: (stars) => `New Record: ${stars} stars!`,
      playgroundRecordSub: 'You found a more optimal route for this level.',
      playgroundComplete: (xp) => `Level completed! (+${xp} XP)`,
      playgroundCompleteSub: (stars) => `Score: ${stars} out of 3 stars`,
      examPassed: (xp) => `Chapter exam passed! (+${xp} XP)`,
      examPassedSub: 'The next chapter is now unlocked.',
      pomodoroDone: 'Focus session complete! (+15 XP)',
      pomodoroSub: 'Time for a 5-minute break.',
      questReward: (xp) => `Daily Quest Reward (+${xp} XP)`,
    },
    compass: {
      badge: 'Language Alchemist',
      title: 'Language Alchemist — Roadmap & Zero-to-Hero Academy',
      subtitle: 'Master the key 20% fast: describe your learning goal or follow a curated 6-week offline track.',
      backToCoach: 'Back to Interactive Academy',
      progressLabel: 'Track Progress:',
      promptPlaceholder: 'e.g., Learn Go backend or Flutter mobile apps in 6 weeks...',
      generating: 'Building...',
      buildBtn: 'Build 80/20 Map',
      trackTabsAria: 'Select language or skill track',
      trackTitle: (label) => `${label} Mastery Track`,
      deleteCustom: 'Delete',
      deleteCustomTitle: 'Delete custom track',
      offlineError: 'Server unreachable — you can use the 6 built-in offline tracks below.',
      offlineFallbackNotice: 'AI server unavailable — this 6-week roadmap was built locally from an 80/20 offline template and saved on your device.',
      genError: 'Unable to generate a smart roadmap right now.',
      lockedMsg: (w, t, pw, pt) =>
        pw && pt
          ? `Week ${w} ("${t}") is locked — complete Week ${pw} ("${pt}") first.`
          : `Week ${w} is locked.`,
      projectPrefix: 'Project:',
      markDone: 'Mark Done',
      practiceInNoAi: 'Practice related challenge in Pure Code Club',
    },
    beginner: {
      eyebrow: 'Language Alchemist — 5-Language Academy',
      heading: 'Choose your language',
      subtext: (bCh, bLen, aCh, aLen) =>
        `Each language has two structured tiers: Beginner (${bCh} chapters • ${bLen} lessons) and Advanced (${aCh} chapters • ${aLen} lessons). Lessons unlock step by step, with a chapter exam at the end of each unit. (Detailed lesson prose is currently in Persian.)`,
      selectLangAria: 'Select a language to start learning',
      continueAdv: 'Continue Advanced Tier',
      continueBeg: 'Continue Beginner Tier',
      startBeg: 'Start Beginner Tier',
      advancedLabel: 'Advanced',
      totalProgress: (d, t) => `Total progress: ${d} / ${t} lessons`,
      idleLessonsCount: (t) => `${t} interactive lessons in 2 tiers`,
      tierHeadingExam: (tier, ch) => `${tier} — ${ch} Exam`,
      tierHeadingLesson: (tier, order, total, title) => `${tier} — Lesson ${order} of ${total}: ${title}`,
      beginnerName: 'Beginner Tier',
      advancedName: 'Advanced Tier',
      tierProgress: (isAdv) => (isAdv ? 'Advanced progress:' : 'Beginner progress:'),
      tierSectionAria: 'Select learning tier',
      begSub: (c) => `${c} step-by-step chapters + exams`,
      advSubUnlocked: (c) => `${c} advanced chapters + exams`,
      advSubLocked: 'Complete all 5 beginner chapters & exams',
      chaptersTitle: (tier) => `${tier} Chapters (with Chapter Exam)`,
      chaptersHint: 'Pass each chapter exam to unlock the next chapter',
      examPassedShort: 'Exam ✓',
      examReadyShort: 'Exam Ready',
      chapterExamTab: 'Chapter Exam',
      advUnlockedTitle: (lang) => `${lang} Advanced Tier unlocked!`,
      advUnlockedDesc: (bLen, aLen) =>
        `You finished all ${bLen} beginner lessons and 5 chapter exams! Jump into ${aLen} advanced lessons or head to the 80/20 roadmap.`,
      enterAdvanced: 'Enter Advanced Tier',
      allCompleteTitle: (lang) => `Congrats! Both ${lang} tiers completed!`,
      allCompleteDesc: (bLen, aLen) =>
        `Beginner (${bLen}/${bLen}) and Advanced (${aLen}/${aLen}) are complete with all chapter exams passed. You are ready for Pure Code Club and the 80/20 roadmap.`,
      showHint: 'Hint',
      closeHint: 'Hide Hint',
      showSolution: 'Full Solution',
      closeSolution: 'Hide Solution',
      solutionLabel: (lang) => `Sample solution (${lang}):`,
      resetCode: 'Reset Code',
      nextLesson: 'Next Lesson',
      startChapterExam: 'Start Chapter Exam',
      prevLesson: 'Previous Lesson',
      nextLessonWithTitle: (t) => `Next: ${t}`,
      reviewExam: 'Review Chapter Exam',
      takeExam: 'Chapter Exam',
      editorAria: (order) => `Exercise editor for lesson ${order}`,
    },
    exam: {
      backToLessons: 'Back to Chapter Lessons',
      badge: 'Chapter Exam • No Starter Solution',
      passedBadge: 'Passed',
      pendingBadge: 'Pending',
      victoryTitle: (ch) => `${ch} exam passed!`,
      victoryNext: 'Concepts locked in — the next chapter is now unlocked.',
      victoryAdv: 'Awesome! Beginner tier is complete and Advanced tier is unlocked.',
      victoryDone: 'Congratulations! You finished both tiers and all chapter exams.',
      enterNextCh: 'Go to Next Chapter',
      enterAdv: 'Enter Advanced Tier',
      enterRoadmap: 'Open 80/20 Roadmap',
      part1Title: (n) => `Part 1 — Conceptual Questions (${n})`,
      selectedCount: (d, t) => `${d}/${t} answered`,
      correctExplain: (txt) => `✓ Correct — ${txt}`,
      wrongExplain: (topic) => `✕ Incorrect or unanswered — review: ${topic}`,
      part2Title: (lang) => `Part 2 — Practical Coding Exam (${lang})`,
      noAnswerBadge: 'No solution button',
      exampleLabel: 'Example:',
      editorAria: (ch) => `Exam editor for ${ch}`,
      resetBtn: 'Reset Template',
      submitBtn: 'Submit & Grade Exam',
      resultTitle: 'Practical Grading Result',
      test1: 'Exam Test 1',
      test2: 'Exam Test 2',
      readyDetail: 'Ready to grade',
      initialPrompt: (n) => `Answer all ${n} theory questions and write the code above, then click "Submit & Grade Exam".`,
      allPassedMsg: (n) => `Great job! All ${n} theory questions are correct and every coding test passed.`,
      nonePassedMsg: (c, n) => `Theory: ${c}/${n} correct · Coding task hasn't passed all tests yet.`,
      codeOnlyMsg: (c, n) => `Coding tests passed! Theory: ${c}/${n} correct — review flagged questions.`,
      theoryOnlyMsg: (n) => `All theory questions (${n}/${n}) correct! Fix the coding task so every test passes.`,
    },
    playground: {
      badge: (c) => `${c} levels across 4 sectors`,
      subtitle: (m) => `Combine move blocks, loops up to ×${m}, and conditions to earn up to 3 stars per level.`,
      starsLabel: 'Stars:',
      chaptersAria: 'Playground sectors',
      levelsAria: 'Select level in active sector',
      goToCurrent: 'Go to current unlocked level',
      targetOptimal: (opt, steps) => `3-Star Target: ≤ ${opt} blocks · Steps: ${steps}`,
      fuelAria: 'Fuel cell',
      rocketAria: 'Rocket',
      nextLevel: 'Next Level',
      paletteTitle: 'Logic Block Palette',
      loadHint: 'Load Hint',
      emptyBlocks: 'No blocks added yet — pick from the palette above.',
      liveCodePlaceholder: '# Your blocks translate into real code here...',
      resetBtn: 'Start Over',
      clearBtn: 'Clear Queue',
      speedAria: 'Run speed',
      runBtn: 'Launch Rocket',
      initialTip: 'Add blocks, click ×1 to repeat them, and inspect the generated code.',
      readyMsg: 'Ready to launch from start.',
      needOneBlock: 'Add at least one block to the queue first.',
      runningMsg: 'Rocket is executing your program...',
      hintLoaded: 'Suggested sequence loaded — hit Launch Rocket!',
      winMsg: (s, xp) => `Awesome! All fuel collected and reached the pad (${s}/3 stars — +${xp} XP)`,
      missingFuel: (rem) => `Reached the pad, but ${rem} fuel cell(s) remain!`,
      crashMsg: 'Asteroid collision! Try a different route.',
      lockedSector: (s, p) => `"${s}" is locked — complete "${p}" first.`,
      lockedLevel: (n, p) => (p ? `"${n}" is locked — complete "${p}" first.` : `"${n}" is locked.`),
      collectFuel: 'Collect Fuel',
      ifFuelCollect: 'If Fuel, Collect',
    },
    noAi: {
      rulesBtn: 'Club Rules',
      chooseModeAria: 'Choose coding practice mode',
      chooseModeTitle: 'Pick a practice mode that fits your goal',
      rule1Title: '1. Blank Editor + Interview Mode',
      rule1Desc: 'Tracks start with a blank editor (or broken starter code for bug hunts). Interview mode locks hints.',
      rule2Title: '2. Step-by-step Hints + Patterns',
      rule2Desc: 'Unlock progressive hints or similar solved patterns whenever you get stuck.',
      rule3Title: '3. Clean Solution After Passing',
      rule3Desc: 'Once all tests pass, compare your work against the idiomatic reference solution.',
      switchModeAria: 'Switch Pure Code Club tracks',
      backToModes: 'Back to Club Tracks',
      searchPlaceholder: 'Search challenge title...',
      emptyFilter: 'No challenge matches this filter.',
      listAria: 'Coding challenges list',
      ideAria: 'No-AI coding workspace',
      langSelectAria: 'Select editor language',
      bugBanner: 'Bug Hunt Lab: broken starter code is preloaded. Run tests, find the bug, and fix it.',
      interviewBanner: 'Timed interview mode is active — hints, lessons, and starter scaffolds are locked.',
      interviewLocked: 'Helpers are locked during interview mode',
      hintBtnOpen: 'Hint & Edge Cases (Step 1)',
      hintBtnClose: 'Hide Hint',
      unlockSolutionMsg: 'Solve this challenge first to unlock the reference solution',
      customInputPlaceholderAria: 'Custom JSON input for testing',
    },
  },
};

export function useTranslations() {
  return TRANSLATIONS;
}
