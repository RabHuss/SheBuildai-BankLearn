// BankLearn content: interface text, lessons and quiz, in English (en) and Hausa (ha).
// Hausa text is a first draft. Have it reviewed by a fluent speaker before the pilot (PRD section 6).
// {n}, {a}, {name}, {max}, {s}, {t} are placeholders filled in by app.js.

export const UI = {
  en: {
    home: 'Home', learn: 'Learn', quiz: 'Quiz', history: 'History', settings: 'Settings',
    tagline: 'Learn it. Practise it. Use digital finance with confidence.',
    banner: 'Practice only. All money here is pretend. Never type your real bank PIN.',
    hello: 'Welcome', homeLead: 'Practise banking safely. Mistakes here cost nothing.',
    practicePin: 'Your practice PIN is 1234. It only works inside BankLearn.',
    atm: 'ATM practice', atmSub: 'Withdraw cash, check balance, transfer',
    bank: 'Mobile banking', bankSub: 'Transfer, airtime and bills',
    wallet: 'Mobile wallet', walletSub: 'Add, send, receive and pay',
    lessons: 'Lessons', lessonsSub: 'Simple lessons on digital money',
    quizSub: 'Test what you know',
    historySub: 'Every practice payment',
    bankBal: 'Practice bank account', walletBal: 'Practice wallet',
    lessonsDone: 'Lessons done', bestScore: 'Best quiz score',
    show: 'Show', hide: 'Hide',
    // ATM
    atmWelcome: 'Welcome to the practice ATM', insertCard: 'Tap the card to insert it',
    reading: 'Reading card…', enterPin: 'Enter your 4-digit PIN',
    pinHint: 'Cover the keypad with your hand when you type a real PIN.',
    wrongPin: 'Wrong PIN. Tries left: {n}',
    cardRetained: 'Too many wrong PINs. The ATM has kept your card. In real life, call your bank on its official number.',
    chooseService: 'Choose a service', balanceEnq: 'Balance enquiry', withdraw: 'Cash withdrawal',
    transfer: 'Transfer', miniStatement: 'Mini statement', otherAmount: 'Other amount',
    enterAmount: 'Enter amount and press Enter', enterAcct: 'Enter the 10-digit account number',
    atmMultiple: 'Amount must be in steps of ₦500, like ₦1,000 or ₦1,500',
    atmMax: 'The most you can take at once is ₦40,000',
    counting: 'Counting your cash…', takeCash: 'Please take your cash',
    anotherTx: 'Do you want another transaction?', yes: 'Yes', no: 'No',
    takeCard: 'Take your card. Thank you!', rememberCard: 'Always take your card and cash before you leave.',
    cancel: 'Cancel', clear: 'Clear', enter: 'Enter', startAgain: 'Start again',
    availBal: 'Available balance', lastTx: 'Last 5 transactions',
    confirmTransfer: 'Send {a} to {name}?',
    keypadHelp: 'Use the keypad below the screen.',
    // errors
    errAmount: 'Enter an amount greater than zero',
    errFunds: 'Not enough money in this practice account',
    errAcct: 'Account number must be exactly 10 digits',
    errPhone: 'Phone number must be 11 digits and start with 0',
    errPin: 'Wrong practice PIN. Hint: it is 1234.',
    errField: 'Please fill in this field',
    errDigits: 'This number must be {n} digits',
    errMax: 'The most you can send at once is {max}',
    errChoose: 'Please choose one',
    // bank
    bankTitle: 'BankLearn practice bank', acctNo: 'Account number', acctName: 'Account name',
    checkName: 'Check the name before you send. Wrong number, wrong person!',
    recipientBank: "Receiver's bank", choose: 'Choose…', narration: 'Note (optional)',
    continue: 'Continue', back: 'Back', review: 'Check the details',
    reviewHint: 'Make sure everything is correct. A real transfer cannot be undone.',
    confirmPin: 'Enter practice PIN to confirm', confirm: 'Confirm',
    success: 'Successful', ref: 'Reference', newBalance: 'New balance', done: 'Done',
    airtime: 'Buy airtime', network: 'Network', phone: 'Phone number',
    bills: 'Pay bills', billType: 'Bill type', electricity: 'Electricity (prepaid meter)',
    tv: 'TV subscription', water: 'Water bill', meterNo: 'Meter or customer number',
    token: 'Your practice token', amount: 'Amount (₦)', to: 'To', fee: 'Fee', type: 'Type',
    recent: 'Recent transactions', noTx: 'No transactions yet', seeAll: 'See all',
    // wallet
    addMoney: 'Add money', fromBank: 'From your practice bank account',
    send: 'Send', sendMoney: 'Send money', receive: 'Receive', payShop: 'Pay a shop',
    shopCode: 'Shop code (6 digits)', shopName: 'Shop',
    walletNo: 'Your wallet number',
    receiveHint: 'Give this number to the person sending you money. Never share your PIN.',
    simReceive: 'Pretend a friend sends you ₦2,000',
    received: 'You received {a} from {name}', receivedTx: 'Money received',
    // history
    all: 'All', resetMoney: 'Reset practice money',
    confirmReset: 'This sets balances back to the start and clears the history. Continue?',
    practiceTag: 'Practice', moneyIn: 'Money in', moneyOut: 'Money out',
    // learn
    lessonOf: 'Lesson {n}', example: 'Example', listen: 'Listen', pause: 'Pause', stop: 'Stop',
    replay: 'Replay', noAudio: 'No recording for this lesson yet. Please read the text.',
    markDone: 'Mark as done', completed: 'Done', tryIt: 'Practise it now', nextLesson: 'Next lesson',
    allLessons: 'All lessons',
    // quiz
    quizIntro: '10 questions. You will see the right answer after each one.',
    start: 'Start quiz', question: 'Question {n} of {t}', correct: 'Correct!', wrong: 'Not quite.',
    next: 'Next', finish: 'See my score', score: 'You scored {s} out of {t}',
    reviewQs: 'Questions to review', yourAns: 'Your answer', rightAns: 'Right answer',
    retry: 'Try again', perfect: 'Excellent! You got every question right.', lastScore: 'Last score',
    // settings
    language: 'Language', textSize: 'Text size', normal: 'Normal', large: 'Large', xlarge: 'Extra large',
    contrast: 'High contrast', motion: 'Reduce motion', on: 'On', off: 'Off',
    resetAll: 'Clear all practice data',
    confirmResetAll: 'This clears balances, history, lesson progress and quiz scores. Continue?',
    about: 'About BankLearn',
    aboutText: 'BankLearn is a learning tool. It is not a bank, does not connect to any bank and never moves real money. It works fully offline.',
    simulated: 'Simulated'
  },
  ha: {
    home: 'Gida', learn: 'Koyo', quiz: 'Jarrabawa', history: 'Tarihi', settings: 'Saituna',
    tagline: 'Koya shi. Gwada shi. Yi amfani da kuɗin zamani da ƙwarin gwiwa.',
    banner: 'Gwaji kawai. Duk kuɗin nan na wasa ne. Kada ka taɓa rubuta PIN ɗin bankinka na gaskiya.',
    hello: 'Barka da zuwa', homeLead: 'Yi gwajin banki cikin aminci. Kuskure a nan ba ya jawo asara.',
    practicePin: 'PIN ɗinka na gwaji shi ne 1234. A cikin BankLearn kawai yake aiki.',
    atm: 'Gwajin ATM', atmSub: 'Cire kuɗi, duba ragowa, tura kuɗi',
    bank: 'Bankin waya', bankSub: 'Tura kuɗi, katin waya da biyan kuɗaɗe',
    wallet: 'Walat ta waya', walletSub: 'Saka, aika, karɓa da biya',
    lessons: 'Darussa', lessonsSub: 'Darussa masu sauƙi kan kuɗin zamani',
    quizSub: 'Gwada abin da ka sani',
    historySub: 'Duk biyan kuɗin gwaji',
    bankBal: 'Asusun banki na gwaji', walletBal: 'Walat na gwaji',
    lessonsDone: 'Darussan da aka gama', bestScore: 'Mafi kyawun maki',
    show: 'Nuna', hide: 'Ɓoye',
    atmWelcome: 'Barka da zuwa ATM na gwaji', insertCard: 'Taɓa katin don saka shi',
    reading: 'Ana karanta katin…', enterPin: 'Shigar da PIN mai lamba 4',
    pinHint: 'Ka rufe faifan lambobi da hannunka idan kana rubuta PIN na gaskiya.',
    wrongPin: 'PIN ba daidai ba ne. Sauran dama: {n}',
    cardRetained: 'An yi kuskuren PIN da yawa. ATM ta riƙe katinka. A zahiri, kira bankinka ta lambarsu ta hukuma.',
    chooseService: 'Zaɓi abin da kake so', balanceEnq: 'Duba ragowar kuɗi', withdraw: 'Cire kuɗi',
    transfer: 'Tura kuɗi', miniStatement: 'Taƙaitaccen bayanin asusu', otherAmount: 'Wani adadi',
    enterAmount: 'Shigar da adadi sannan ka danna Tabbatar', enterAcct: 'Shigar da lambar asusu mai lamba 10',
    atmMultiple: 'Adadin ya kasance na ₦500, ₦1,000, ₦1,500 da sauransu',
    atmMax: 'Mafi yawan da za ka iya cirewa a lokaci ɗaya ₦40,000 ne',
    counting: 'Ana ƙirga kuɗinka…', takeCash: 'Don Allah ka karɓi kuɗinka',
    anotherTx: 'Kana son wata hada-hadar?', yes: 'Ee', no: "A'a",
    takeCard: 'Karɓi katinka. Na gode!', rememberCard: 'Kullum ka karɓi katinka da kuɗinka kafin ka tafi.',
    cancel: 'Soke', clear: 'Goge', enter: 'Tabbatar', startAgain: 'Sake farawa',
    availBal: 'Ragowar kuɗi', lastTx: 'Hada-hada 5 na ƙarshe',
    confirmTransfer: 'A tura {a} zuwa ga {name}?',
    keypadHelp: 'Yi amfani da faifan lambobi da ke ƙasan allo.',
    errAmount: 'Shigar da adadin da ya fi sifili',
    errFunds: 'Babu isasshen kuɗi a cikin wannan asusun gwaji',
    errAcct: 'Lambar asusu dole ta zama lambobi 10 daidai',
    errPhone: 'Lambar waya dole ta zama lambobi 11 kuma ta fara da 0',
    errPin: 'PIN na gwaji ba daidai ba ne. Alama: 1234 ne.',
    errField: 'Don Allah cike wannan wuri',
    errDigits: 'Wannan lamba dole ta zama lambobi {n}',
    errMax: 'Mafi yawan da za ka iya tura wa a lokaci ɗaya {max} ne',
    errChoose: 'Don Allah zaɓi ɗaya',
    bankTitle: 'Bankin gwaji na BankLearn', acctNo: 'Lambar asusu', acctName: 'Sunan mai asusu',
    checkName: 'Duba sunan kafin ka tura. Lambar da ba daidai ba, mutumin da ba daidai ba!',
    recipientBank: 'Bankin wanda za a tura wa', choose: 'Zaɓi…', narration: 'Bayani (ba dole ba)',
    continue: 'Ci gaba', back: 'Koma baya', review: 'Duba bayanan',
    reviewHint: 'Tabbatar komai daidai ne. Ba a iya mayar da tura kuɗi na gaskiya.',
    confirmPin: 'Shigar da PIN na gwaji don tabbatarwa', confirm: 'Tabbatar',
    success: 'An yi nasara', ref: 'Lambar shaida', newBalance: 'Sabon ragowar kuɗi', done: 'An gama',
    airtime: 'Sayi katin waya', network: 'Kamfanin layi', phone: 'Lambar waya',
    bills: 'Biyan kuɗaɗe', billType: 'Irin biya', electricity: 'Wutar lantarki (mita)',
    tv: 'Kuɗin talabijin', water: 'Kuɗin ruwa', meterNo: 'Lambar mita ko ta abokin ciniki',
    token: 'Lambar tokin ɗinka na gwaji', amount: 'Adadi (₦)', to: 'Zuwa ga', fee: 'Caji', type: 'Iri',
    recent: 'Hada-hadar baya-bayan nan', noTx: 'Babu hada-hada tukuna', seeAll: 'Duba duka',
    addMoney: 'Saka kuɗi', fromBank: 'Daga asusun bankinka na gwaji',
    send: 'Aika', sendMoney: 'Aika kuɗi', receive: 'Karɓa', payShop: 'Biya a shago',
    shopCode: 'Lambar shago (lambobi 6)', shopName: 'Shago',
    walletNo: 'Lambar walat ɗinka',
    receiveHint: 'Ba da wannan lambar ga wanda zai aiko maka kuɗi. Kada ka taɓa ba da PIN ɗinka.',
    simReceive: 'Ɗauka cewa aboki ya aiko maka ₦2,000',
    received: 'Ka karɓi {a} daga {name}', receivedTx: 'Kuɗi da aka karɓa',
    all: 'Duka', resetMoney: 'Sake saita kuɗin gwaji',
    confirmReset: 'Wannan zai mayar da kuɗi yadda suke a farko kuma ya goge tarihi. A ci gaba?',
    practiceTag: 'Gwaji', moneyIn: 'Kuɗi mai shigowa', moneyOut: 'Kuɗi mai fita',
    lessonOf: 'Darasi na {n}', example: 'Misali', listen: 'Saurara', pause: 'Dakata', stop: 'Tsaya',
    replay: 'Sake kunnawa', noAudio: 'Babu rikodin wannan darasi tukuna. Don Allah karanta rubutun.',
    markDone: 'Na gama', completed: 'An gama', tryIt: 'Gwada yanzu', nextLesson: 'Darasi na gaba',
    allLessons: 'Duk darussa',
    quizIntro: 'Tambayoyi 10. Za ka ga amsa daidai bayan kowace tambaya.',
    start: 'Fara jarrabawa', question: 'Tambaya ta {n} cikin {t}', correct: 'Daidai ne!', wrong: 'Ba daidai ba.',
    next: 'Na gaba', finish: 'Ga makina', score: 'Ka sami {s} cikin {t}',
    reviewQs: 'Tambayoyin da za a sake dubawa', yourAns: 'Amsarka', rightAns: 'Amsa daidai',
    retry: 'Sake gwadawa', perfect: 'Madalla! Ka amsa duka tambayoyin daidai.', lastScore: 'Maki na ƙarshe',
    language: 'Harshe', textSize: 'Girman rubutu', normal: 'Na yau da kullum', large: 'Babba', xlarge: 'Babba sosai',
    contrast: 'Bambancin launi mai ƙarfi', motion: 'Rage motsi', on: 'A kunne', off: 'A kashe',
    resetAll: 'Goge duk bayanan gwaji',
    confirmResetAll: 'Wannan zai goge kuɗi, tarihi, ci gaban darussa da makin jarrabawa. A ci gaba?',
    about: 'Game da BankLearn',
    aboutText: 'BankLearn kayan koyo ne. Ba banki ba ne, ba ya haɗuwa da kowane banki kuma ba ya motsa kuɗi na gaskiya. Yana aiki gaba ɗaya ba tare da intanet ba.',
    simulated: 'Na gwaji'
  }
};

// Fictional names only: BankLearn must not imitate real banks or networks (PRD sections 5.2 and 13).
export const BANKS = ['Demo Bank One', 'Demo Bank Two', 'Demo Bank Three', 'Demo Microfinance'];
export const NETWORKS = ['Network A', 'Network B', 'Network C', 'Network D'];
export const PEOPLE = ['Aisha Bello', 'Musa Ibrahim', 'Hauwa Sani', 'Yusuf Abdullahi', 'Zainab Umar',
  'Ibrahim Lawal', 'Fatima Garba', 'Sani Danjuma', 'Halima Yakubu', 'Abubakar Musa'];
export const SHOPS = ['Mama Aisha Provisions', 'Sani Phone Accessories', 'Kantin Malam Bello',
  'Halima Fabrics', 'Yusuf Fuel Station', 'Zainab Kitchen'];

export const LESSONS = [
  {
    id: 1, sim: 'bank',
    title: { en: 'What is digital banking?', ha: 'Menene bankin zamani?' },
    points: [
      { en: 'Digital banking means using your phone, a card or a machine to use your bank account, without going inside the bank.',
        ha: 'Bankin zamani shi ne amfani da waya, kati ko na\'ura don sarrafa asusun bankinka ba tare da shiga cikin banki ba.' },
      { en: 'You can check your balance, send money, buy airtime and pay bills at any time.',
        ha: 'Kana iya duba ragowar kuɗi, tura kuɗi, sayen katin waya da biyan kuɗaɗe a kowane lokaci.' },
      { en: 'It saves time and transport money.', ha: 'Yana adana lokaci da kuɗin mota.' }
    ],
    example: { en: 'Amina sells tomatoes. A customer pays her by transfer, and she sees the money on her phone in seconds.',
      ha: 'Amina tana sayar da tumatir. Wani mai saye ya biya ta ta hanyar tura kuɗi, sai ta ga kuɗin a wayarta nan take.' }
  },
  {
    id: 2, sim: 'bank',
    title: { en: 'Bank accounts', ha: 'Asusun banki' },
    points: [
      { en: 'A bank account keeps your money safe at a bank.', ha: 'Asusun banki yana ajiye kuɗinka lafiya a banki.' },
      { en: 'Your account number has 10 digits. You can share it so that people can send you money.',
        ha: 'Lambar asusunka tana da lambobi 10. Kana iya ba da ita don mutane su aiko maka kuɗi.' },
      { en: 'A savings account is for keeping money. A current account is for frequent business payments.',
        ha: 'Asusun ajiya don adana kuɗi ne. Asusun kasuwanci (current) don yawan biyan kuɗi ne.' }
    ],
    example: { en: 'Musa opens a savings account and puts ₦1,000 in it every market day.',
      ha: 'Musa ya buɗe asusun ajiya kuma yana saka ₦1,000 a ciki kowace ranar kasuwa.' }
  },
  {
    id: 3, sim: 'atm',
    title: { en: 'Using an ATM', ha: 'Yadda ake amfani da ATM' },
    points: [
      { en: 'Insert your card, enter your PIN, choose a service, then follow the steps on the screen.',
        ha: 'Saka katinka, shigar da PIN, zaɓi abin da kake so, sannan bi matakan da ke kan allo.' },
      { en: 'Cover the keypad with your hand when you type your PIN.',
        ha: 'Rufe faifan lambobi da hannunka lokacin da kake rubuta PIN.' },
      { en: 'Never accept help from strangers at the ATM.', ha: 'Kada ka karɓi taimako daga baƙi a wurin ATM.' },
      { en: 'Take your cash and your card before you leave.', ha: 'Karɓi kuɗinka da katinka kafin ka tafi.' }
    ],
    example: { en: 'If the machine keeps your card, call your bank on the number on its official sign, not a number a stranger gives you.',
      ha: 'Idan na\'urar ta riƙe katinka, kira bankinka ta lambar da ke kan allonsu na hukuma, ba lambar da baƙo ya ba ka ba.' }
  },
  {
    id: 4, sim: 'bank',
    title: { en: 'Sending money (transfers)', ha: 'Tura kuɗi' },
    points: [
      { en: "You need the receiver's bank and their 10-digit account number.",
        ha: 'Kana buƙatar bankin wanda za ka tura wa da lambar asusunsa mai lamba 10.' },
      { en: 'Always check the account name that appears before you confirm.',
        ha: 'Kullum ka duba sunan asusu da ya bayyana kafin ka tabbatar.' },
      { en: 'Keep the reference number in case there is a problem.',
        ha: 'Ajiye lambar shaida (reference) idan wata matsala ta taso.' }
    ],
    example: { en: "Hauwa types one wrong digit. The name shown is not her sister's, so she stops and fixes it.",
      ha: "Hauwa ta rubuta lamba ɗaya ba daidai ba. Sunan da ya bayyana ba na 'yar uwarta ba ne, don haka ta tsaya ta gyara." }
  },
  {
    id: 5, sim: 'wallet',
    title: { en: 'Mobile wallets', ha: 'Walat ta waya' },
    points: [
      { en: 'A mobile wallet keeps money linked to your phone number.', ha: 'Walat ta waya tana ajiye kuɗi a kan lambar wayarka.' },
      { en: 'You can add money from your bank, send to other phone numbers and pay in shops.',
        ha: 'Kana iya saka kuɗi daga bankinka, aika wa wasu lambobin waya, da biya a shaguna.' },
      { en: 'Protect your wallet with a PIN that only you know.', ha: 'Kare walat ɗinka da PIN da kai kaɗai ka sani.' }
    ],
    example: { en: "Ibrahim pays for fuel by typing the station's shop code into his wallet.",
      ha: 'Ibrahim ya biya kuɗin mai ta hanyar rubuta lambar shagon gidan mai a walat ɗinsa.' }
  },
  {
    id: 6, sim: 'history',
    title: { en: 'Balance and transaction history', ha: 'Ragowar kuɗi da tarihin hada-hada' },
    points: [
      { en: 'Your balance is how much money is in your account right now.',
        ha: 'Ragowar kuɗi shi ne yawan kuɗin da ke cikin asusunka a yanzu.' },
      { en: 'Your transaction history shows every payment in and out.',
        ha: 'Tarihin hada-hada yana nuna duk kuɗin da ya shigo da wanda ya fita.' },
      { en: 'Check it often. If you see a payment you did not make, tell your bank quickly.',
        ha: 'Riƙa duba shi. Idan ka ga biyan da ba kai ka yi ba, sanar da bankinka da sauri.' }
    ],
    example: { en: 'Zainab checks her mini statement every week to make sure all her sales money arrived.',
      ha: 'Zainab tana duba taƙaitaccen bayanin asusunta kowane mako don tabbatar da cewa duk kuɗin cinikinta sun shigo.' }
  },
  {
    id: 7, sim: 'bank',
    title: { en: 'Airtime and bills', ha: 'Katin waya da biyan kuɗaɗe' },
    points: [
      { en: 'Buy airtime by choosing the network, the phone number and the amount.',
        ha: 'Sayi katin waya ta zaɓar kamfanin layi, lambar waya da adadi.' },
      { en: 'Pay for electricity with your meter number and keep the token you receive.',
        ha: 'Biya kuɗin wuta da lambar mitarka kuma ka ajiye lambar tokin da aka ba ka.' },
      { en: 'Check the phone or meter number twice before you pay.',
        ha: 'Duba lambar waya ko ta mita sau biyu kafin ka biya.' }
    ],
    example: { en: 'Yusuf buys ₦500 airtime for his mother without leaving his shop.',
      ha: 'Yusuf ya sayi katin waya na ₦500 wa mahaifiyarsa ba tare da barin shagonsa ba.' }
  },
  {
    id: 8, sim: 'atm',
    title: { en: 'Protect your PIN', ha: 'Kare PIN ɗinka' },
    points: [
      { en: 'Your PIN is the key to your money. Never tell anyone, not even bank staff.',
        ha: "PIN ɗinka mabuɗin kuɗinka ne. Kada ka faɗa wa kowa, har ma da ma'aikatan banki." },
      { en: 'Do not write it on your card or keep it with the card.',
        ha: 'Kada ka rubuta shi a kan katinka ko ka ajiye shi tare da katin.' },
      { en: 'Avoid easy PINs like 1234 or your year of birth.',
        ha: 'Guji PIN mai sauƙi kamar 1234 ko shekarar haihuwarka.' }
    ],
    example: { en: 'BankLearn uses 1234 only because this is practice. Your real PIN should be hard to guess.',
      ha: 'BankLearn tana amfani da 1234 ne kawai saboda gwaji ne. PIN ɗinka na gaskiya ya zama mai wuyar ganewa.' }
  },
  {
    id: 9, sim: null,
    title: { en: 'Spotting scams', ha: "Gane 'yan damfara" },
    points: [
      { en: 'Banks will never call or text you to ask for your PIN, password or OTP code.',
        ha: 'Banki ba zai taɓa kiran ka ko aiko maka saƙo yana neman PIN, kalmar sirri ko lambar OTP ɗinka ba.' },
      { en: 'Be careful with messages saying you won a prize or your account is blocked.',
        ha: 'Ka yi hankali da saƙonnin da ke cewa ka ci kyauta ko an rufe asusunka.' },
      { en: 'If someone rushes you to act now, stop and check with your bank.',
        ha: 'Idan wani yana gaggauta maka ka yi abu yanzu, tsaya ka tuntuɓi bankinka.' }
    ],
    example: { en: 'Fatima gets a text: "Your BVN is blocked. Send your PIN to fix it." She deletes it, because banks never ask for a PIN.',
      ha: 'Fatima ta sami saƙo: "An rufe BVN ɗinki. Aiko da PIN don a gyara." Ta goge shi, domin banki ba ya neman PIN.' }
  },
  {
    id: 10, sim: null,
    title: { en: 'Managing your money', ha: 'Sarrafa kuɗinka' },
    points: [
      { en: 'Write down what you earn and what you spend.', ha: 'Rubuta abin da kake samu da abin da kake kashewa.' },
      { en: 'Keep business money and home money apart.', ha: 'Raba kuɗin kasuwanci da kuɗin gida.' },
      { en: 'Save a little every time you earn, even ₦200.', ha: 'Ajiye ɗan kuɗi duk lokacin da ka samu, ko da ₦200 ne.' }
    ],
    example: { en: 'Halima saves ₦500 every market day. After a year she has enough to buy more stock.',
      ha: 'Halima tana ajiye ₦500 kowace ranar kasuwa. Bayan shekara ɗaya ta tara isasshen kuɗi don ƙara kaya.' }
  }
];

export const QUIZ = [
  { q: { en: 'What should you do with your PIN?', ha: 'Me ya kamata ka yi da PIN ɗinka?' },
    o: [{ en: 'Tell bank staff if they ask', ha: "Faɗa wa ma'aikatan banki idan sun tambaya" },
        { en: 'Keep it secret from everyone', ha: 'Ɓoye shi daga kowa' },
        { en: 'Write it on your card', ha: 'Rubuta shi a kan katinka' }],
    a: 1, why: { en: 'Nobody needs your PIN, not even bank staff. Keep it secret.', ha: "Babu wanda yake buƙatar PIN ɗinka, har ma da ma'aikatan banki. Ɓoye shi." } },
  { q: { en: 'How many digits does a bank account number have?', ha: 'Lambobi nawa ne lambar asusun banki take da su?' },
    o: [{ en: '8', ha: '8' }, { en: '10', ha: '10' }, { en: '11', ha: '11' }],
    a: 1, why: { en: 'Account numbers have 10 digits. Phone numbers have 11.', ha: 'Lambar asusu tana da lambobi 10. Lambar waya tana da 11.' } },
  { q: { en: 'Before you confirm a transfer, what should you check?', ha: 'Kafin ka tabbatar da tura kuɗi, me ya kamata ka duba?' },
    o: [{ en: 'The account name shown', ha: 'Sunan asusun da ya bayyana' },
        { en: 'Your airtime balance', ha: 'Ragowar katin wayarka' },
        { en: 'Nothing, just press send', ha: 'Ba komai, danna aika kawai' }],
    a: 0, why: { en: 'The name tells you whether the money is going to the right person.', ha: 'Sunan yana nuna maka ko kuɗin zai je wurin mutumin da ya dace.' } },
  { q: { en: 'A stranger at the ATM offers to help you. What do you do?', ha: 'Wani baƙo a wurin ATM ya ce zai taimaka maka. Me za ka yi?' },
    o: [{ en: 'Give them your card and PIN', ha: 'Ba shi katinka da PIN' },
        { en: 'Say no thank you and press Cancel', ha: "Ka ce a'a na gode sannan ka danna Soke" },
        { en: 'Tell them your balance', ha: 'Faɗa masa ragowar kuɗinka' }],
    a: 1, why: { en: 'Strangers at ATMs can steal your PIN or card. Cancel and ask the bank for help.', ha: 'Baƙi a wurin ATM suna iya sace PIN ko katinka. Soke ka nemi taimako daga banki.' } },
  { q: { en: 'A text says your account is blocked and asks for your PIN. What is it?', ha: 'Wani saƙo ya ce an rufe asusunka kuma yana neman PIN ɗinka. Menene wannan?' },
    o: [{ en: 'A message from your bank', ha: 'Saƙo daga bankinka' },
        { en: 'A scam', ha: 'Damfara' },
        { en: 'A prize', ha: 'Kyauta' }],
    a: 1, why: { en: 'Banks never ask for your PIN by text or phone call. It is a scam.', ha: 'Banki ba ya taɓa neman PIN ta saƙo ko kiran waya. Damfara ce.' } },
  { q: { en: 'What does "balance" mean?', ha: 'Menene ma\'anar "ragowar kuɗi"?' },
    o: [{ en: 'The money in your account now', ha: 'Kuɗin da ke cikin asusunka yanzu' },
        { en: 'Your PIN', ha: 'PIN ɗinka' },
        { en: "Your bank's address", ha: 'Adireshin bankinka' }],
    a: 0, why: { en: 'Your balance is the money available in your account right now.', ha: 'Ragowar kuɗi shi ne kuɗin da ke akwai a asusunka a yanzu.' } },
  { q: { en: 'After an ATM withdrawal, what must you take?', ha: 'Bayan cire kuɗi a ATM, me dole ka karɓa?' },
    o: [{ en: 'Only the cash', ha: 'Kuɗin kawai' },
        { en: 'Your card and your cash', ha: 'Katinka da kuɗinka' },
        { en: 'Nothing', ha: 'Ba komai' }],
    a: 1, why: { en: 'Always take both your card and your cash before you walk away.', ha: 'Kullum ka karɓi katinka da kuɗinka kafin ka tafi.' } },
  { q: { en: 'Which PIN is the safest?', ha: 'Wane PIN ne ya fi aminci?' },
    o: [{ en: '1234', ha: '1234' },
        { en: 'Your year of birth', ha: 'Shekarar haihuwarka' },
        { en: 'A number only you know that is hard to guess', ha: 'Lambar da kai kaɗai ka sani kuma mai wuyar ganewa' }],
    a: 2, why: { en: 'Easy PINs like 1234 or a birth year are the first ones thieves try.', ha: 'PIN masu sauƙi kamar 1234 ko shekarar haihuwa su ne ɓarayi suka fara gwadawa.' } },
  { q: { en: 'To receive money into a mobile wallet, what do you share?', ha: 'Don karɓar kuɗi a walat ta waya, me za ka bayar?' },
    o: [{ en: 'Your wallet (phone) number', ha: 'Lambar walat (wayarka)' },
        { en: 'Your PIN', ha: 'PIN ɗinka' },
        { en: 'Your OTP code', ha: 'Lambar OTP ɗinka' }],
    a: 0, why: { en: 'People only need your wallet number to send you money. Never share a PIN or OTP.', ha: 'Mutane suna buƙatar lambar walat ɗinka kawai don aiko maka kuɗi. Kada ka ba da PIN ko OTP.' } },
  { q: { en: 'Which is a good money habit?', ha: 'Wanne ne kyakkyawar ɗabi\'ar kuɗi?' },
    o: [{ en: 'Spending all your sales money', ha: 'Kashe duk kuɗin ciniki' },
        { en: 'Saving a little each time you earn', ha: 'Ajiye ɗan kuɗi duk lokacin da ka samu' },
        { en: 'Mixing business and home money', ha: 'Haɗa kuɗin kasuwanci da na gida' }],
    a: 1, why: { en: 'Small, regular savings grow over time and protect you in hard times.', ha: 'Ƙananan ajiya na yau da kullum suna girma kuma suna kare ka a lokacin wahala.' } }
];
