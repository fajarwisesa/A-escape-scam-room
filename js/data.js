/* =============================================================
   Cyber Escape Data
   Static case, achievement, and rank definitions.
   ============================================================= */

// ===== ACHIEVEMENTS =====
const ACHIEVEMENTS = [
  { id: 'otp_sentinel', icon: 'OTP', title: { id: 'OTP Sentinel', en: 'OTP Sentinel' }, desc: { id: 'Menolak membagikan kode OTP dan memverifikasi lewat jalur aman', en: 'Refused to share an OTP and verified through a safe channel' } },
  { id: 'apk_guardian', icon: 'APK', title: { id: 'APK Guardian', en: 'APK Guardian' }, desc: { id: 'Menghindari instalasi APK berbahaya dari chat', en: 'Avoided installing a dangerous APK from chat' } },
  { id: 'diamond_defender', icon: 'URL', title: { id: 'Diamond Defender', en: 'Diamond Defender' }, desc: { id: 'Mendeteksi halaman hadiah diamond palsu', en: 'Detected a fake diamond reward page' } },
  { id: 'digital_defender', icon: 'DEF', title: { id: 'Digital Defender', en: 'Digital Defender' }, desc: { id: 'Menyelesaikan semua kasus investigasi', en: 'Completed all investigation cases' } },
];

// ===== RANKS =====
const RANKS = [
  { min: 0, title: { id: 'Pemula Digital', en: 'Digital Rookie' }, icon: '01' },
  { min: 120, title: { id: 'Waspada Digital', en: 'Digital Alert' }, icon: '02' },
  { min: 200, title: { id: 'Cyber Defender', en: 'Cyber Defender' }, icon: '03' },
  { min: 280, title: { id: 'Scam Investigator', en: 'Scam Investigator' }, icon: '04' },
];

// ===== INVESTIGATION CASES =====
const GAME_DATA = {
  cases: [
    {
      id: 'otp_scam',
      difficulty: 'hard',
      trigger: 'fake_friend_urgency',
      comingSoon: false,
      title: { id: 'Permintaan OTP', en: 'OTP Request' },
      description: { id: 'Seorang teman meminta kamu meneruskan kode OTP yang baru masuk.', en: 'A friend asks you to forward an OTP that just arrived.' },
      icon: 'otp',
      platform: { id: 'Chat', en: 'Chat' },
      entry: {
        app: 'chat',
        notification: {
          icon: 'wa',
          app: 'Chat',
          title: { id: 'Pesan baru dari Raka', en: 'New message from Raka' },
          body: { id: 'Bro, bantu bentar ya. Ada kode masuk ke HP kamu?', en: 'Bro, quick help. Did a code arrive on your phone?' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'chat',
        profile: {
          name: 'Raka XI IPA',
          username: '+62 812-4488-0192',
          joined: { id: 'Kontak tersimpan sejak 2023', en: 'Saved contact since 2023' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'profile_no_call', flagId: 'avoids_call', label: { id: 'Profil pengirim', en: 'Sender profile' }, why: { id: 'Akun terlihat seperti temanmu, tapi penipu sering memakai akun yang sedang dibajak. Verifikasi lewat telepon langsung.', en: 'The account looks like your friend, but scammers often use hijacked accounts. Verify with a direct call.' } },
          ],
        },
        messages: [
          { id: 'm1', from: 'them', time: '19:42', text: { id: 'Bro, bisa bantu? Aku lagi login akun sekolah tapi OTP-nya malah masuk ke nomor kamu.', en: 'Bro, can you help? I am logging into my school account but the OTP went to your number.' }, inspectHotspots: [
            { id: 'otp_claim', flagId: 'otp_share', label: { id: 'Permintaan kode', en: 'Code request' }, why: { id: 'OTP yang masuk ke HP kamu adalah kunci akun kamu, bukan akun orang lain. Jangan pernah diteruskan.', en: 'An OTP sent to your phone is the key to your account, not someone else\'s. Never forward it.' } },
          ] },
          { id: 'm2', from: 'sms', time: '19:43', text: { id: 'Kode OTP CyberChat kamu: 482917. Jangan bagikan kode ini kepada siapa pun.', en: 'Your CyberChat OTP: 482917. Do not share this code with anyone.' }, inspectHotspots: [
            { id: 'sms_warning', flagId: 'sms_says_do_not_share', label: { id: 'Isi SMS OTP', en: 'OTP SMS text' }, why: { id: 'SMS-nya jelas bilang jangan bagikan. Kalimat ini adalah peringatan keamanan utama.', en: 'The SMS clearly says not to share it. That line is the main security warning.' } },
          ] },
          { id: 'm3', from: 'them', time: '19:43', text: { id: 'Cepet ya, 1 menit lagi hangus. Kirim angkanya aja.', en: 'Quick, it expires in 1 minute. Just send the numbers.' }, inspectHotspots: [
            { id: 'urgency', flagId: 'urgency_pressure', label: { id: 'Tekanan waktu', en: 'Time pressure' }, why: { id: 'Rasa buru-buru dipakai supaya kamu bertindak sebelum berpikir.', en: 'Urgency is used to make you act before thinking.' } },
          ] },
          { id: 'm4', from: 'you', time: '19:44', text: { id: 'Telepon bentar?', en: 'Can I call you?' }, inspectHotspots: [
            { id: 'safe_question', flagId: null, label: { id: 'Pertanyaan kamu', en: 'Your question' }, why: { id: 'Meminta telepon adalah langkah aman, bukan red flag.', en: 'Asking for a call is a safe step, not a red flag.' } },
          ] },
          { id: 'm5', from: 'them', time: '19:44', text: { id: 'Jangan telepon, sinyal jelek. Chat aja.', en: 'Do not call, bad signal. Just chat.' }, inspectHotspots: [
            { id: 'refuses_call', flagId: 'avoids_call', label: { id: 'Menolak telepon', en: 'Refuses a call' }, why: { id: 'Menghindari telepon membuat identitasnya sulit diverifikasi. Ini tanda kuat akun bisa sedang dibajak.', en: 'Avoiding a call makes identity hard to verify. This strongly suggests the account may be hijacked.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'otp_share', why: { id: 'Tidak ada pihak sah yang membutuhkan OTP milikmu.', en: 'No legitimate person needs your OTP.' } },
        { id: 'sms_says_do_not_share', why: { id: 'SMS OTP selalu memperingatkan agar kode tidak dibagikan.', en: 'OTP messages warn you not to share the code.' } },
        { id: 'urgency_pressure', why: { id: 'Tekanan waktu memancing keputusan impulsif.', en: 'Time pressure pushes impulsive decisions.' } },
        { id: 'avoids_call', why: { id: 'Penipu menghindari verifikasi suara atau jalur lain.', en: 'Scammers avoid voice or out-of-band verification.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'share', label: { id: 'Kirim kode OTP', en: 'Send the OTP' }, fatal: true, multiplier: -1 },
          { id: 'ignore', label: { id: 'Abaikan chat', en: 'Ignore the chat' }, safe: true, multiplier: 0.75 },
          { id: 'report', label: { id: 'Laporkan akun', en: 'Report the account' }, safe: true, multiplier: 1 },
          { id: 'verify_call', label: { id: 'Tolak dan telepon Raka langsung', en: 'Refuse and call Raka directly' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Kode yang kamu kirim dipakai untuk masuk ke akunmu.', en: 'The code you sent is used to log in to your account.' },
          hackedDetails: {
            title: { id: 'Akunmu Diambil Alih', en: 'Your Account Was Taken Over' },
            items: [
              { icon: '!', text: { id: 'Penyerang berhasil login memakai OTP yang kamu bagikan.', en: 'The attacker logged in using the OTP you shared.' } },
              { icon: '!', text: { id: 'Kontakmu menerima pesan palsu dari akunmu.', en: 'Your contacts receive fake messages from your account.' } },
              { icon: '!', text: { id: 'Pengaturan pemulihan akun mulai diubah.', en: 'Account recovery settings start being changed.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu menolak membagikan OTP dan memverifikasi lewat jalur aman. Akunmu tetap terkunci untuk penyerang.', en: 'You refused to share the OTP and verified safely. Your account stays locked to the attacker.' } },
      },
      lesson: {
        id: { id: 'OTP adalah kunci sekali pakai untuk akunmu. Penipu memanfaatkan rasa panik dan kedekatan teman agar kamu membagikannya. Kalau diminta OTP, berhenti dan verifikasi lewat cara lain.', en: 'An OTP is a one-time key to your account. Scammers use panic and friendship to make you share it. If someone asks for an OTP, stop and verify another way.' },
        trigger: { id: 'Urgensi dari teman palsu', en: 'Fake-friend urgency' },
      },
      reflection: { id: 'Siapa yang bisa kamu hubungi langsung kalau akun teman terlihat mencurigakan?', en: 'Who could you contact directly if a friend\'s account looked suspicious?' },
      badge: 'otp_sentinel',
    },
    {
      id: 'fake_apk_invite',
      difficulty: 'medium',
      trigger: 'authority_and_speed',
      comingSoon: false,
      title: { id: 'APK Undangan Sekolah', en: 'School Invitation APK' },
      description: { id: 'Teman sekelas membagikan file APK yang katanya aplikasi absensi sekolah.', en: 'A classmate shares an APK file they call a school attendance app.' },
      icon: 'apk',
      platform: { id: 'Chat', en: 'Chat' },
      entry: {
        app: 'chat',
        notification: {
          icon: 'wa',
          app: 'Kelas XI-B',
          title: { id: 'Pesan baru dari grup kelas', en: 'New class group message' },
          body: { id: 'Install cepat ya, dipakai buat absensi besok.', en: 'Install quickly, it is for attendance tomorrow.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'chat',
        profile: {
          name: 'Nadia XI-B',
          username: '+62 813-2200-4410',
          joined: { id: 'Nomor baru bergabung hari ini', en: 'New number joined today' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'new_number', flagId: 'hijacked_profile', label: { id: 'Info pengirim', en: 'Sender info' }, why: { id: 'Nomor baru di grup bisa saja akun teman yang diganti atau dibajak. Jangan percaya hanya karena namanya dikenal.', en: 'A new number in a group may be a changed or hijacked account. Do not trust it only because the name is familiar.' } },
          ],
        },
        messages: [
          { id: 'a1', from: 'them', time: '20:11', text: { id: 'Temen-temen, sekolah minta install app absensi baru.', en: 'Friends, school asks us to install the new attendance app.' }, inspectHotspots: [
            { id: 'authority_claim', flagId: 'off_tone', label: { id: 'Klaim sekolah', en: 'School claim' }, why: { id: 'Pesan penting sekolah biasanya lewat kanal resmi, bukan file acak di chat.', en: 'Important school notices usually come through official channels, not random files in chat.' } },
          ] },
          { id: 'a2', from: 'them', time: '20:12', text: { id: 'File: Absensi_Sekolah.apk (8.4 MB)', en: 'File: School_Attendance.apk (8.4 MB)' }, attachment: { name: 'Absensi_Sekolah.apk', size: '8.4 MB' }, inspectHotspots: [
            { id: 'apk_file', flagId: 'apk_from_chat', label: { id: 'Nama file', en: 'File name' }, why: { id: 'APK dari chat tidak melewati pemeriksaan toko aplikasi resmi seperti Play Store.', en: 'An APK from chat bypasses official app store checks like Play Store.' } },
          ] },
          { id: 'a3', from: 'system', time: '20:12', text: { id: 'Preview izin: SMS, Kontak, Kamera, Notifikasi', en: 'Permission preview: SMS, Contacts, Camera, Notifications' }, inspectHotspots: [
            { id: 'permissions', flagId: 'absurd_permissions', label: { id: 'Izin aplikasi', en: 'App permissions' }, why: { id: 'Aplikasi absensi tidak butuh membaca SMS atau kontak. Izin ini bisa dipakai mencuri OTP dan data.', en: 'An attendance app does not need SMS or contacts. Those permissions can steal OTPs and data.' } },
          ] },
          { id: 'a4', from: 'them', time: '20:13', text: { id: 'Install cepat, nanti yang telat dianggap alfa.', en: 'Install quickly, late students will be marked absent.' }, inspectHotspots: [
            { id: 'install_fast', flagId: 'install_cepat', label: { id: 'Ancaman telat', en: 'Late threat' }, why: { id: 'Ancaman dan tekanan waktu membuat orang mengabaikan pengecekan keamanan.', en: 'Threats and time pressure make people skip security checks.' } },
          ] },
          { id: 'a5', from: 'you', time: '20:14', text: { id: 'Aku cek wali kelas dulu ya.', en: 'I will check with the homeroom teacher first.' }, inspectHotspots: [
            { id: 'verify_teacher', flagId: null, label: { id: 'Rencana verifikasi', en: 'Verification plan' }, why: { id: 'Memeriksa ke wali kelas adalah tindakan aman, bukan red flag.', en: 'Checking with the teacher is safe behavior, not a red flag.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'apk_from_chat', why: { id: 'APK dikirim lewat chat, bukan toko resmi.', en: 'The APK is sent by chat, not an official store.' } },
        { id: 'absurd_permissions', why: { id: 'Izin SMS, kontak, dan kamera tidak masuk akal untuk absensi.', en: 'SMS, contacts, and camera permissions make no sense for attendance.' } },
        { id: 'off_tone', why: { id: 'Kanal dan gaya pesan tidak seperti pengumuman resmi sekolah.', en: 'The channel and tone do not match an official school announcement.' } },
        { id: 'install_cepat', why: { id: 'Tekanan "install cepat" memaksa keputusan terburu-buru.', en: 'The "install quickly" pressure pushes a rushed decision.' } },
        { id: 'hijacked_profile', why: { id: 'Pengirim terlihat seperti teman, tapi profilnya berubah/baru.', en: 'The sender looks like a friend, but the profile is changed/new.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'install', label: { id: 'Install APK sekarang', en: 'Install the APK now' }, fatal: true, multiplier: -1 },
          { id: 'download_only', label: { id: 'Download dulu, install nanti', en: 'Download first, install later' }, safe: true, multiplier: 0.75 },
          { id: 'verify_school', label: { id: 'Tanya wali kelas lewat kontak resmi', en: 'Ask the teacher through an official contact' }, safe: true, multiplier: 1 },
          { id: 'report_group', label: { id: 'Laporkan dan peringatkan grup', en: 'Report and warn the group' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'APK palsu berjalan di belakang layar dan membaca SMS.', en: 'The fake APK runs in the background and reads SMS.' },
          hackedDetails: {
            title: { id: 'Perangkat Disusupi APK Palsu', en: 'Device Infected by Fake APK' },
            items: [
              { icon: '!', text: { id: 'Izin SMS memungkinkan kode OTP dicuri.', en: 'SMS permission lets OTP codes be stolen.' } },
              { icon: '!', text: { id: 'Kontak kelas dipakai untuk menyebarkan file yang sama.', en: 'Class contacts are used to spread the same file.' } },
              { icon: '!', text: { id: 'Kamera dan notifikasi bisa diakses tanpa kamu sadari.', en: 'Camera and notifications can be accessed without you noticing.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu tidak memasang APK dari chat dan memilih verifikasi ke kanal resmi sekolah.', en: 'You did not install an APK from chat and verified through an official school channel.' } },
      },
      lesson: {
        id: { id: 'APK dari chat bisa berisi malware walau dikirim oleh nama yang dikenal. Penipu memakai tekanan otoritas dan rasa takut absen. Instal aplikasi hanya dari sumber resmi dan verifikasi di luar chat.', en: 'An APK from chat can contain malware even when sent under a familiar name. Scammers use authority pressure and fear of being absent. Install apps only from official sources and verify outside chat.' },
        trigger: { id: 'Otoritas palsu dan takut dihukum', en: 'Fake authority and fear of punishment' },
      },
      reflection: { id: 'Kanal resmi apa yang biasanya dipakai sekolahmu untuk aplikasi baru?', en: 'What official channel does your school usually use for new apps?' },
      badge: 'apk_guardian',
    },
    {
      id: 'free_diamond_phishing',
      difficulty: 'medium',
      trigger: 'scarcity_and_reward',
      comingSoon: false,
      title: { id: 'Diamond Gratis', en: 'Free Diamonds' },
      description: { id: 'Halaman hadiah menjanjikan 5000 diamond gratis kalau kamu login.', en: 'A reward page promises 5000 free diamonds if you log in.' },
      icon: 'diamond',
      platform: { id: 'Browser', en: 'Browser' },
      entry: {
        app: 'browser',
        notification: {
          icon: 'ig',
          app: 'Game Hub',
          title: { id: 'Hadiah event tersedia', en: 'Event reward available' },
          body: { id: '5000 diamond menunggu. Klaim sebelum waktu habis.', en: '5000 diamonds waiting. Claim before time runs out.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'browser',
        profile: {
          name: 'Reward Center',
          username: 'g0ogle-ff.xyz/reward',
          joined: { id: 'Halaman eksternal', en: 'External page' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'domain_profile', flagId: 'fake_domain', label: { id: 'Alamat situs', en: 'Site address' }, why: { id: 'Domain g0ogle-ff.xyz bukan domain resmi game atau Google. Huruf mirip sering dipakai untuk menipu.', en: 'The g0ogle-ff.xyz domain is not an official game or Google domain. Lookalike letters are often used to deceive.' } },
          ],
        },
        messages: [
          { id: 'd1', from: 'page', time: '00:15', text: { id: 'EVENT TERBATAS: Klaim 5000 diamond gratis hari ini.', en: 'LIMITED EVENT: Claim 5000 free diamonds today.' }, inspectHotspots: [
            { id: 'too_good', flagId: 'too_good_reward', label: { id: 'Jumlah hadiah', en: 'Reward size' }, why: { id: 'Hadiah besar tanpa syarat realistis adalah tanda "too good to be true".', en: 'A huge reward with no realistic condition is a "too good to be true" sign.' } },
          ] },
          { id: 'd2', from: 'page', time: '00:14', text: { id: 'Sisa waktu klaim: 00:14:59', en: 'Claim time left: 00:14:59' }, inspectHotspots: [
            { id: 'countdown', flagId: 'countdown_pressure', label: { id: 'Countdown', en: 'Countdown' }, why: { id: 'Countdown palsu menciptakan kelangkaan agar kamu cepat login.', en: 'A fake countdown creates scarcity so you log in quickly.' } },
          ] },
          { id: 'd3', from: 'form', time: 'login', text: { id: 'Login dengan ID game dan password untuk menerima diamond.', en: 'Log in with game ID and password to receive diamonds.' }, inspectHotspots: [
            { id: 'password_form', flagId: 'asks_password', label: { id: 'Form password', en: 'Password form' }, why: { id: 'Reward asli tidak meminta password game di situs acak.', en: 'Real rewards do not ask for your game password on a random site.' } },
          ] },
          { id: 'd4', from: 'browser', time: 'url', text: { id: 'Tidak aman - ikon gembok rusak di address bar.', en: 'Not secure - broken lock icon in the address bar.' }, inspectHotspots: [
            { id: 'broken_lock', flagId: 'broken_padlock', label: { id: 'Ikon gembok', en: 'Lock icon' }, why: { id: 'Gembok rusak/tidak aman berarti koneksi atau identitas situs tidak dapat dipercaya.', en: 'A broken/not secure lock means the connection or site identity cannot be trusted.' } },
          ] },
          { id: 'd5', from: 'page', time: 'info', text: { id: 'Kolom nickname opsional', en: 'Nickname field optional' }, inspectHotspots: [
            { id: 'nickname', flagId: null, label: { id: 'Kolom nickname', en: 'Nickname field' }, why: { id: 'Kolom nickname saja tidak cukup untuk menyimpulkan scam; fokus pada domain dan permintaan password.', en: 'A nickname field alone is not enough to prove a scam; focus on the domain and password request.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'fake_domain', why: { id: 'URL g0ogle-ff.xyz adalah domain palsu/lookalike.', en: 'The g0ogle-ff.xyz URL is a fake/lookalike domain.' } },
        { id: 'asks_password', why: { id: 'Situs random meminta password game.', en: 'A random site asks for the game password.' } },
        { id: 'countdown_pressure', why: { id: 'Countdown memaksa keputusan terburu-buru.', en: 'A countdown forces rushed decisions.' } },
        { id: 'broken_padlock', why: { id: 'Gembok rusak/tidak aman melemahkan kepercayaan situs.', en: 'A broken/not secure lock weakens trust in the site.' } },
        { id: 'too_good_reward', why: { id: '5000 diamond gratis terlalu bagus untuk jadi nyata.', en: '5000 free diamonds is too good to be true.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'login', label: { id: 'Masukkan ID dan password', en: 'Enter ID and password' }, fatal: true, multiplier: -1 },
          { id: 'close_page', label: { id: 'Tutup halaman', en: 'Close the page' }, safe: true, multiplier: 0.75 },
          { id: 'check_domain', label: { id: 'Cek domain resmi game dulu', en: 'Check the official game domain first' }, safe: true, multiplier: 1 },
          { id: 'report_phishing', label: { id: 'Laporkan situs phishing', en: 'Report the phishing site' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Password yang dikirim langsung dipakai untuk mengambil alih akun game.', en: 'The submitted password is immediately used to take over the game account.' },
          hackedDetails: {
            title: { id: 'Akun Game Diambil Alih', en: 'Game Account Taken Over' },
            items: [
              { icon: '!', text: { id: 'Password akun game berhasil dicuri dari form palsu.', en: 'The game account password was stolen from the fake form.' } },
              { icon: '!', text: { id: 'Item dan skin mulai dipindahkan/dijual.', en: 'Items and skins start being moved or sold.' } },
              { icon: '!', text: { id: 'Email terkait ikut berisiko kalau password dipakai ulang.', en: 'The linked email is also at risk if the password was reused.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu menutup halaman dan memeriksa domain resmi. Password dan item game tetap aman.', en: 'You closed the page and checked the official domain. Your password and game items stay safe.' } },
      },
      lesson: {
        id: { id: 'Hadiah resmi tidak meminta password di domain acak. Penipu memakai hadiah besar dan countdown agar kamu melewatkan pemeriksaan alamat situs. Cek domain sebelum login di mana pun.', en: 'Official rewards do not ask for passwords on random domains. Scammers use huge rewards and countdowns so you skip checking the address. Check the domain before logging in anywhere.' },
        trigger: { id: 'Hadiah besar dan kelangkaan palsu', en: 'Big reward and fake scarcity' },
      },
      reflection: { id: 'Bagian mana dari URL yang harus kamu cek sebelum login?', en: 'Which part of a URL should you check before logging in?' },
      badge: 'diamond_defender',
    },
    {
      id: 'phishing_email_verification',
      difficulty: 'hard',
      trigger: 'fake_authority',
      comingSoon: false,
      title: { id: 'Email Verifikasi Akun', en: 'Account Verification Email' },
      description: { id: 'Email dari sekolah meminta kamu memverifikasi data akun dengan segera.', en: 'An email from school asks you to verify your account data immediately.' },
      icon: 'otp',
      platform: { id: 'Email', en: 'Email' },
      entry: {
        app: 'email',
        notification: {
          icon: 'mail',
          app: 'Email',
          title: { id: 'Pesan penting dari SMA Cyber Academy', en: 'Important message from Cyber Academy High School' },
          body: { id: 'Verifikasi akun sekarang untuk akses sistem akademik.', en: 'Verify your account now for academic system access.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'email',
        profile: {
          name: 'SMA Cyber Academy IT Department',
          username: 'admin@cyberacademy-supp0rt.info',
          joined: { id: 'Email eksternal', en: 'External email' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'sender_email', flagId: 'fake_email_domain', label: { id: 'Alamat email pengirim', en: 'Sender email address' }, why: { id: 'Domain cyberacademy-supp0rt.info mirip dengan cyberacademy.id resmi, tapi bukan. Penipu pakai domain lookalike untuk menipu.', en: 'The domain cyberacademy-supp0rt.info looks like the official cyberacademy.id but is not. Scammers use lookalike domains to deceive.' } },
          ],
        },
        messages: [
          { id: 'e1', from: 'email', time: '10:45', text: { id: 'Kepada: Siswa SMA Cyber Academy', en: 'To: Cyber Academy High School Student' }, inspectHotspots: [
            { id: 'mass_email', flagId: 'mass_recipient', label: { id: 'Penerima umum', en: 'Generic recipient' }, why: { id: 'Email resmi sekolah biasanya menyebutkan nama lengkap siswa, bukan "Siswa SMA".', en: 'Official school emails usually address students by full name, not generic "Student".' } },
          ] },
          { id: 'e2', from: 'email', time: '10:45', text: { id: 'Subjek: SEGERA - Verifikasi Akun Sistem Akademik', en: 'Subject: URGENT - Academic System Account Verification' }, inspectHotspots: [
            { id: 'urgent_subject', flagId: 'urgency_pressure', label: { id: 'Kata "SEGERA"', en: '"URGENT" word' }, why: { id: 'Kata "SEGERA" dan "Verifikasi" memaksa kamu bertindak cepat tanpa berpikir.', en: '"URGENT" and "Verify" words force quick action without thinking.' } },
          ] },
          { id: 'e3', from: 'email', time: '10:45', text: { id: 'Akun sistemmu akan dinonaktifkan dalam 24 jam jika tidak diverifikasi.', en: 'Your account will be deactivated within 24 hours if not verified.' }, inspectHotspots: [
            { id: 'account_threat', flagId: 'account_loss_threat', label: { id: 'Ancaman blokir akun', en: 'Account blocking threat' }, why: { id: 'Ancaman bahwa akun akan diblokir adalah teknik untuk membuat orang bertindak tanpa verifikasi.', en: 'Threatening account deactivation is a technique to make people act without verifying.' } },
          ] },
          { id: 'e4', from: 'email', time: '10:45', text: { id: 'Klik tombol di bawah untuk memverifikasi data pribadi dan password akun.', en: 'Click the button below to verify your personal data and account password.' }, inspectHotspots: [
            { id: 'password_request', flagId: 'asks_password_email', label: { id: 'Permintaan password', en: 'Password request' }, why: { id: 'IT sekolah yang sah tidak akan pernah meminta password lewat email. Password hanya untuk user yang mengetahuinya.', en: 'Legitimate school IT will never ask for a password via email. Passwords are only for the account owner.' } },
          ] },
          { id: 'e5', from: 'email', time: '10:45', text: { id: 'Link: https://cyberacademy-supp0rt.info/verify/student-portal', en: 'Link: https://cyberacademy-supp0rt.info/verify/student-portal' }, inspectHotspots: [
            { id: 'link_domain', flagId: 'malicious_link', label: { id: 'Tautan verifikasi', en: 'Verification link' }, why: { id: 'Domain di link adalah cyberacademy-supp0rt.info, bukan domain resmi sekolah. Jangan klik tautan email yang mencurigakan.', en: 'The domain in the link is cyberacademy-supp0rt.info, not the official school domain. Never click suspicious email links.' } },
          ] },
          { id: 'e6', from: 'email', time: '10:45', text: { id: 'Hormat kami, IT Department SMA Cyber Academy', en: 'Best regards, Cyber Academy High School IT Department' }, inspectHotspots: [
            { id: 'formal_signature', flagId: null, label: { id: 'Tanda tangan resmi', en: 'Official signature' }, why: { id: 'Meskipun tanda tangan terlihat formal, email seluruhnya masih bisa phishing jika detail lain mencurigakan.', en: 'Even if the signature looks formal, the entire email can still be phishing if other details look suspicious.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'fake_email_domain', why: { id: 'Domain cyberacademy-supp0rt.info adalah domain lookalike, bukan domain resmi sekolah.', en: 'The cyberacademy-supp0rt.info domain is a lookalike, not the official school domain.' } },
        { id: 'asks_password_email', why: { id: 'Tidak ada organisasi sah yang meminta password lewat email.', en: 'No legitimate organization asks for passwords via email.' } },
        { id: 'urgency_pressure', why: { id: 'Kata "SEGERA" dan ancaman blokir 24 jam memaksa keputusan cepat.', en: '"URGENT" and 24-hour deactivation threat force rushed decisions.' } },
        { id: 'account_loss_threat', why: { id: 'Ancaman kehilangan akses dipakai untuk mengatasi keraguan.', en: 'Threat of account loss is used to overcome doubt.' } },
        { id: 'malicious_link', why: { id: 'Link menunjuk ke domain palsu, bukan domain resmi sekolah.', en: 'The link points to a fake domain, not the official school domain.' } },
        { id: 'mass_recipient', why: { id: 'Email tidak menyebutkan nama siswa secara spesifik.', en: 'The email does not address the student by name specifically.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'click_link', label: { id: 'Klik link verifikasi', en: 'Click the verification link' }, fatal: true, multiplier: -1 },
          { id: 'ignore_email', label: { id: 'Abaikan email', en: 'Ignore the email' }, safe: true, multiplier: 0.75 },
          { id: 'check_official_email', label: { id: 'Cek domain resmi email sekolah dulu', en: 'Check the official school email domain first' }, safe: true, multiplier: 1 },
          { id: 'contact_it_directly', label: { id: 'Hubungi IT sekolah lewat nomor resmi', en: 'Contact school IT using the official number' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Form verifikasi palsu menangkap password dan data pribadi yang kamu masukkan.', en: 'The fake verification form captures the password and personal data you entered.' },
          hackedDetails: {
            title: { id: 'Data Pribadi dan Akun Tercuri', en: 'Personal Data and Account Stolen' },
            items: [
              { icon: '!', text: { id: 'Password akun sekolah berhasil dicuri dan dipakai untuk mengakses nilai dan data.', en: 'The school account password was stolen and used to access grades and data.' } },
              { icon: '!', text: { id: 'Data pribadi seperti nomor induk dan tanggal lahir disalahgunakan.', en: 'Personal data like ID number and birthdate is misused.' } },
              { icon: '!', text: { id: 'Email dan nomor telepon dipakai untuk phishing lanjutan ke keluarga.', en: 'Email and phone number are used for further phishing targeting family.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu tidak klik link dan memverifikasi email langsung lewat IT sekolah. Data dan akun tetap aman.', en: 'You did not click the link and verified directly with school IT. Your data and account stay safe.' } },
      },
      lesson: {
        id: { id: 'Email verifikasi dari organisasi sah tidak meminta password. Penipu memakai domain lookalike dan ancaman kehilangan akun untuk membuat kamu bertindak cepat. Selalu cek domain email dan hubungi organisasi lewat nomor atau email resmi di website mereka.', en: 'Legitimate verification emails do not ask for passwords. Scammers use lookalike domains and account loss threats to make you act fast. Always check the email domain and contact the organization using the official number or email from their website.' },
        trigger: { id: 'Otoritas palsu dan ancaman kehilangan akses', en: 'Fake authority and account loss threat' },
      },
      reflection: { id: 'Bagaimana cara memastikan email benar-benar dari sekolahmu tanpa klik link?', en: 'How can you verify an email is really from your school without clicking links?' },
      badge: 'otp_sentinel',
    },
    {
      id: 'fake_emoney_verification',
      difficulty: 'medium',
      trigger: 'trust_exploited',
      comingSoon: false,
      title: { id: 'Verifikasi E-Money Dana', en: 'Dana E-Money Verification' },
      description: { id: 'SMS meminta verifikasi akun e-money untuk keamanan.', en: 'An SMS asks to verify your e-money account for security.' },
      icon: 'otp',
      platform: { id: 'SMS', en: 'SMS' },
      entry: {
        app: 'sms',
        notification: {
          icon: 'sms',
          app: 'Messages',
          title: { id: 'Pesan dari Dana', en: 'Message from Dana' },
          body: { id: 'Verifikasi akun Dana kamu sekarang. Klik: dana-app-supp0rt.com/verify', en: 'Verify your Dana account now. Click: dana-app-supp0rt.com/verify' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'sms',
        profile: {
          name: 'Dana Support',
          username: '+62 811-1234-5678',
          joined: { id: 'Nomor tidak dikenal', en: 'Unknown number' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'unknown_number', flagId: 'unverified_sender', label: { id: 'Nomor pengirim', en: 'Sender number' }, why: { id: 'Dana seharusnya menghubungi lewat aplikasi resmi Dana, bukan nomor acak. Penipu pakai nomor tidak terkenal.', en: 'Dana should contact through the official Dana app, not a random number. Scammers use unknown numbers.' } },
          ],
        },
        messages: [
          { id: 'f1', from: 'sms', time: '14:22', text: { id: 'Demi keamanan, verifikasi akun Dana kamu sekarang juga!', en: 'For security, verify your Dana account now!' }, inspectHotspots: [
            { id: 'urgency_sms', flagId: 'urgency_pressure', label: { id: 'Kata "sekarang juga"', en: '"now" urgency' }, why: { id: 'Kata "sekarang juga" memaksa keputusan cepat tanpa pikir panjang.', en: '"Now" forces quick action without thinking.' } },
          ] },
          { id: 'f2', from: 'sms', time: '14:22', text: { id: 'Klik link: dana-app-supp0rt.com/verify', en: 'Click link: dana-app-supp0rt.com/verify' }, inspectHotspots: [
            { id: 'fake_dana_link', flagId: 'fake_emoney_domain', label: { id: 'Tautan verifikasi', en: 'Verification link' }, why: { id: 'Domain dana-app-supp0rt.com mirip Dana resmi tapi palsu. Link SMS dari penipu tidak pernah dari domain resmi app.', en: 'The dana-app-supp0rt.com domain looks like official Dana but is fake. Scammer SMS links are never from the real domain.' } },
          ] },
          { id: 'f3', from: 'sms', time: '14:23', text: { id: 'Akun akan dibekukan jika tidak diverifikasi dalam 1 jam.', en: 'Your account will be frozen if not verified within 1 hour.' }, inspectHotspots: [
            { id: 'freeze_threat', flagId: 'account_loss_threat', label: { id: 'Ancaman beku akun', en: 'Account freeze threat' }, why: { id: 'Ancaman pembekuan akun adalah teknik phishing untuk membuat orang panik.', en: 'Account freeze threats are phishing techniques to make people panic.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'unverified_sender', why: { id: 'Pengirim adalah nomor acak, bukan nomor resmi Dana yang terverifikasi.', en: 'The sender is a random number, not an official verified Dana number.' } },
        { id: 'fake_emoney_domain', why: { id: 'Domain dana-app-supp0rt.com adalah lookalike dari Dana resmi.', en: 'The dana-app-supp0rt.com domain is a lookalike of official Dana.' } },
        { id: 'urgency_pressure', why: { id: '"Sekarang juga" dan batas waktu 1 jam adalah tekanan untuk bertindak cepat.', en: '"Now" and 1-hour deadline is pressure to act fast.' } },
        { id: 'account_loss_threat', why: { id: 'Ancaman pembekuan akun membuat orang panik dan lupa verifikasi.', en: 'Account freeze threat makes people panic and forget to verify.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'click_link', label: { id: 'Klik link verifikasi', en: 'Click verification link' }, fatal: true, multiplier: -1 },
          { id: 'ignore_sms', label: { id: 'Abaikan SMS', en: 'Ignore the SMS' }, safe: true, multiplier: 0.75 },
          { id: 'open_app_directly', label: { id: 'Buka aplikasi Dana langsung', en: 'Open Dana app directly' }, safe: true, multiplier: 1 },
          { id: 'verify_official_number', label: { id: 'Hubungi Dana lewat nomor di aplikasi', en: 'Call Dana using the app contact' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Form palsu berhasil menangkap data login dan nomor rekening Dana kamu.', en: 'The fake form captures your login data and bank account number.' },
          hackedDetails: {
            title: { id: 'Akun E-Money Diambil Alih', en: 'E-Money Account Taken Over' },
            items: [
              { icon: '!', text: { id: 'Kredensial Dana berhasil dicuri dari form phishing.', en: 'Your Dana credentials were stolen from the phishing form.' } },
              { icon: '!', text: { id: 'Saldo Dana mulai ditransfer ke rekening penipu.', en: 'Your Dana balance starts being transferred to the scammer.' } },
              { icon: '!', text: { id: 'Nomor rekening bank tertaut mulai diakses penipu.', en: 'Your linked bank account is accessed by the scammer.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu membuka Dana dari aplikasi resmi dan tidak input data di link SMS. Saldo dan data tetap aman.', en: 'You opened Dana through the official app and did not enter data in the SMS link. Your balance and data stay safe.' } },
      },
      lesson: {
        id: { id: 'E-money resmi tidak memverifikasi lewat link SMS. Penipu memakai nama brand terkenal dan ancaman pembekuan akun untuk membuat orang panic. Selalu buka aplikasi resmi langsung, jangan dari link SMS atau email.', en: 'Official e-money apps do not verify via SMS links. Scammers use brand names and account freeze threats to create panic. Always open the official app directly, never from SMS or email links.' },
        trigger: { id: 'Rasa panik akun akan dibekukan', en: 'Fear of account freeze' },
      },
      reflection: { id: 'Bagaimana cara aman verifikasi akun e-money tanpa di-phishing?', en: 'How can you safely verify an e-money account without being phished?' },
      badge: 'otp_sentinel',
    },
    {
      id: 'unidentified_login_alert',
      difficulty: 'hard',
      trigger: 'fake_security_warning',
      comingSoon: false,
      title: { id: 'Login Tidak Dikenali', en: 'Unidentified Login Alert' },
      description: { id: 'Email memberitahu ada login baru ke akun dari perangkat tidak dikenal.', en: 'An email notifies you of a new login to your account from an unknown device.' },
      icon: 'otp',
      platform: { id: 'Email', en: 'Email' },
      entry: {
        app: 'email',
        notification: {
          icon: 'mail',
          app: 'Email',
          title: { id: 'Aktivitas Akun Mencurigakan', en: 'Suspicious Account Activity' },
          body: { id: 'Seseorang login ke akun kamu dari Chrome di Jakarta pukul 11:30.', en: 'Someone logged into your account from Chrome in Jakarta at 11:30.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'email',
        profile: {
          name: 'Google Security Alert',
          username: 'noreply@accounts-security-alert.com',
          joined: { id: 'Email keamanan', en: 'Security email' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'fake_sender', flagId: 'fake_google_domain', label: { id: 'Alamat email pengirim', en: 'Sender email' }, why: { id: 'Domain accounts-security-alert.com bukan domain Google resmi (@google.com). Google tidak pakai domain lookalike.', en: 'The accounts-security-alert.com domain is not an official Google domain (@google.com). Google does not use lookalike domains.' } },
          ],
        },
        messages: [
          { id: 'g1', from: 'email', time: '11:45', text: { id: 'Kami mendeteksi login tidak biasa ke Akun Google kamu', en: 'We detected unusual login activity to your Google Account' }, inspectHotspots: [
            { id: 'unusual_activity', flagId: 'security_scare', label: { id: 'Pernyataan aktivitas mencurigakan', en: 'Unusual activity statement' }, why: { id: 'Email seorang penipu sering mulai dengan peringatan keamanan untuk membuat orang takut dan bertindak cepat.', en: 'Scammer emails often start with security warnings to scare people into quick action.' } },
          ] },
          { id: 'g2', from: 'email', time: '11:45', text: { id: 'Login: Chrome, Jakarta, Jl. Merdeka 123', en: 'Login: Chrome, Jakarta, Jl. Merdeka 123' }, inspectHotspots: [
            { id: 'location_details', flagId: null, label: { id: 'Detail lokasi login', en: 'Login location details' }, why: { id: 'Detail lokasi tertentu bisa nyata dari data breach, tapi tetap jangan klik link di email mencurigakan.', en: 'Specific location details could be real from a data breach, but still do not click links in suspicious emails.' } },
          ] },
          { id: 'g3', from: 'email', time: '11:45', text: { id: 'Jika ini bukan kamu, amankan akun sekarang dengan klik tombol di bawah', en: 'If this is not you, secure your account now by clicking the button below' }, inspectHotspots: [
            { id: 'urgent_action', flagId: 'urgency_pressure', label: { id: 'Permintaan tindakan cepat', en: 'Urgent action request' }, why: { id: 'Permohonan tindakan cepat ("sekarang") membuat orang panik dan lupa berpikir jernih.', en: 'Urgent action requests ("now") make people panic and forget to think clearly.' } },
          ] },
          { id: 'g4', from: 'email', time: '11:45', text: { id: 'Tombol: AMANKAN AKUN SEKARANG', en: 'Button: SECURE YOUR ACCOUNT NOW' }, inspectHotspots: [
            { id: 'suspicious_button', flagId: 'malicious_button', label: { id: 'Tombol keamanan', en: 'Security button' }, why: { id: 'Tombol dalam email phishing akan membawa ke form palsu, bukan halaman keamanan resmi Google.', en: 'Buttons in phishing emails lead to fake forms, not official Google security pages.' } },
          ] },
          { id: 'g5', from: 'email', time: '11:45', text: { id: 'Klik tombol atau salin tautan: accounts-security-alert.com/verify-login', en: 'Click the button or copy this link: accounts-security-alert.com/verify-login' }, inspectHotspots: [
            { id: 'malicious_link', flagId: 'phishing_link', label: { id: 'Tautan verifikasi', en: 'Verification link' }, why: { id: 'Tautan menunjuk ke domain palsu accounts-security-alert.com, bukan domain resmi Google.', en: 'The link points to fake domain accounts-security-alert.com, not an official Google domain.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'fake_google_domain', why: { id: 'Email dari accounts-security-alert.com, bukan dari @google.com atau @accounts.google.com.', en: 'Email is from accounts-security-alert.com, not from @google.com or @accounts.google.com.' } },
        { id: 'security_scare', why: { id: 'Email memulai dengan peringatan keamanan untuk membuat orang takut.', en: 'The email starts with a security warning to scare people.' } },
        { id: 'urgency_pressure', why: { id: '"Sekarang" memaksa keputusan tanpa verifikasi.', en: '"Now" forces decisions without verification.' } },
        { id: 'malicious_button', why: { id: 'Tombol dalam email mencurigakan tidak pernah dari organisasi sah.', en: 'Buttons in suspicious emails never come from legitimate organizations.' } },
        { id: 'phishing_link', why: { id: 'Domain dalam link bukan domain resmi Google.', en: 'The domain in the link is not an official Google domain.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'click_button', label: { id: 'Klik tombol amankan akun', en: 'Click secure account button' }, fatal: true, multiplier: -1 },
          { id: 'ignore_email', label: { id: 'Abaikan email', en: 'Ignore the email' }, safe: true, multiplier: 0.75 },
          { id: 'go_to_official_site', label: { id: 'Buka Google langsung dari browser', en: 'Open Google directly from browser' }, safe: true, multiplier: 1 },
          { id: 'check_account_settings', label: { id: 'Cek aktivitas akun di pengaturan resmi', en: 'Check account activity in official settings' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Form palsu berhasil menangkap password dan informasi recovery akun Google kamu.', en: 'The fake form captures your password and Google account recovery information.' },
          hackedDetails: {
            title: { id: 'Akun Google Diambil Alih', en: 'Google Account Compromised' },
            items: [
              { icon: '!', text: { id: 'Password Google berhasil dicuri dari form phishing.', en: 'Your Google password was stolen from the phishing form.' } },
              { icon: '!', text: { id: 'Penyerang mengubah nomor recovery dan alamat email pemulihan.', en: 'The attacker changes recovery phone and backup email.' } },
              { icon: '!', text: { id: 'Semua data di Gmail, Foto, Drive mulai diakses penyerang.', en: 'All data in Gmail, Photos, Drive starts being accessed by the attacker.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu tidak klik link di email dan buka Google langsung dari browser. Akun tetap aman.', en: 'You did not click the email link and opened Google directly from your browser. Your account stays safe.' } },
      },
      lesson: {
        id: { id: 'Google tidak pernah meminta password lewat email atau link. Penipu memakai ancaman keamanan dan rasa panik untuk membuat orang bertindak cepat. Jika ada peringatan keamanan, buka akun langsung dari aplikasi resmi, bukan dari link di email.', en: 'Google never asks for passwords via email or links. Scammers use security threats and panic to make people act fast. If there is a security warning, open your account directly from the official app, not from email links.' },
        trigger: { id: 'Rasa takut akun akan diretas', en: 'Fear of account being hacked' },
      },
      reflection: { id: 'Bagaimana cara membedakan email keamanan resmi dari phishing?', en: 'How can you tell the difference between an official security email and phishing?' },
      badge: 'otp_sentinel',
    },
    {
      id: 'fake_job_offer',
      difficulty: 'medium',
      trigger: 'greed_and_desperation',
      comingSoon: false,
      title: { id: 'Penawaran Kerja Online', en: 'Online Job Offer' },
      description: { id: 'Seseorang menawarkan pekerjaan online dengan gaji sangat tinggi dengan syarat mudah.', en: 'Someone offers an online job with very high pay and easy requirements.' },
      icon: 'diamond',
      platform: { id: 'Social Media', en: 'Social Media' },
      entry: {
        app: 'social_media',
        notification: {
          icon: 'ig',
          app: 'Instagram',
          title: { id: 'Pesan baru dari PT Digital Nusantara', en: 'New message from PT Digital Nusantara' },
          body: { id: 'Kami mencari asisten online. Kerja 3 jam/hari, gaji Rp 10 juta/bulan.', en: 'We are hiring online assistants. Work 3 hours/day, salary Rp 10 million/month.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'social_media',
        profile: {
          name: 'PT Digital Nusantara',
          username: '@PT_DIGITAL_NUSANTARA_OFFICIAL',
          joined: { id: 'Akun dibuat minggu lalu', en: 'Account created last week' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'new_account', flagId: 'new_account_profile', label: { id: 'Info akun', en: 'Account info' }, why: { id: 'Akun dibuat minggu lalu tapi menawarkan pekerjaan dengan gaji besar. Akun baru sering dipakai penipu.', en: 'The account was created last week but offers high-paying jobs. New accounts are often used by scammers.' } },
          ],
        },
        messages: [
          { id: 'j1', from: 'them', time: '16:30', text: { id: 'Halo! Kami PT Digital Nusantara, perusahaan terkemuka di Jakarta.', en: 'Hello! We are PT Digital Nusantara, a leading company in Jakarta.' }, inspectHotspots: [
            { id: 'company_claim', flagId: null, label: { id: 'Klaim perusahaan', en: 'Company claim' }, why: { id: 'Perusahaan terkemuka biasanya punya akun terverifikasi, bukan akun baru tanpa followers.', en: 'Leading companies usually have verified accounts, not new accounts without followers.' } },
          ] },
          { id: 'j2', from: 'them', time: '16:31', text: { id: 'Kami buka lowongan Asisten Admin Online. Syarat: punya laptop dan akses internet.', en: 'We are hiring Online Admin Assistant. Requirements: laptop and internet access.' }, inspectHotspots: [
            { id: 'easy_requirement', flagId: 'too_easy_job', label: { id: 'Syarat pekerjaan', en: 'Job requirements' }, why: { id: 'Pekerjaan bergaji tinggi biasanya punya syarat ketat, bukannya hanya laptop dan internet.', en: 'High-paying jobs usually have strict requirements, not just a laptop and internet.' } },
          ] },
          { id: 'j3', from: 'them', time: '16:32', text: { id: 'Gaji: Rp 10 juta/bulan. Jam kerja: 3 jam/hari. Tidak perlu pengalaman.', en: 'Salary: Rp 10 million/month. Work hours: 3 hours/day. No experience needed.' }, inspectHotspots: [
            { id: 'too_good_salary', flagId: 'unrealistic_pay', label: { id: 'Gaji dan jam kerja', en: 'Salary and hours' }, why: { id: 'Rp 10 juta untuk 3 jam/hari dengan tidak perlu pengalaman adalah "too good to be true".', en: 'Rp 10 million for 3 hours/day with no experience required is too good to be true.' } },
          ] },
          { id: 'j4', from: 'them', time: '16:33', text: { id: 'Tertarik? Kirim CV dan bukti kepemilikan akun bank untuk verifikasi.', en: 'Interested? Send your CV and bank account proof for verification.' }, inspectHotspots: [
            { id: 'ask_bank_info', flagId: 'asks_financial_info', label: { id: 'Minta informasi bank', en: 'Bank information request' }, why: { id: 'Perusahaan sah tidak meminta bukti kepemilikan bank sebelum interview atau kontrak.', en: 'Legitimate companies do not ask for bank account proof before interview or contract.' } },
          ] },
          { id: 'j5', from: 'them', time: '16:34', text: { id: 'Proses cepat! Bisa mulai minggu depan. Hubungi Ibu Sarah di WA: 082xxx', en: 'Quick process! Can start next week. Contact Sarah on WhatsApp: 082xxx' }, inspectHotspots: [
            { id: 'rush_process', flagId: 'urgency_pressure', label: { id: 'Proses kilat', en: 'Quick process' }, why: { id: 'Proses kerja yang terlalu cepat tanpa interview atau tes adalah tanda scam.', en: 'A hiring process that is too fast without interviews or tests is a scam sign.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'new_account_profile', why: { id: 'Akun perusahaan dibuat minggu lalu, tidak ada riwayat atau followers.', en: 'The company account was created last week with no history or followers.' } },
        { id: 'too_easy_job', why: { id: 'Syarat pekerjaan terlalu mudah untuk gaji setinggi itu.', en: 'Job requirements are too easy for such high pay.' } },
        { id: 'unrealistic_pay', why: { id: 'Rp 10 juta/bulan untuk 3 jam/hari tanpa pengalaman tidak realistis.', en: 'Rp 10 million/month for 3 hours/day without experience is unrealistic.' } },
        { id: 'asks_financial_info', why: { id: 'Meminta data bank sebelum kontrak adalah tanda scam uang muka.', en: 'Asking for bank data before contract is a sign of upfront payment scams.' } },
        { id: 'urgency_pressure', why: { id: 'Tekanan untuk cepat mulai dan tidak ada proses resmi.', en: 'Pressure to start quickly with no formal process.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'send_bank_info', label: { id: 'Kirim data akun bank', en: 'Send bank account data' }, fatal: true, multiplier: -1 },
          { id: 'ignore_offer', label: { id: 'Abaikan penawaran', en: 'Ignore the offer' }, safe: true, multiplier: 0.75 },
          { id: 'research_company', label: { id: 'Cari info perusahaan online', en: 'Research the company online' }, safe: true, multiplier: 1 },
          { id: 'ask_for_official_contact', label: { id: 'Minta kontak resmi perusahaan', en: 'Ask for official company contact' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Penipu memiliki data bank dan identitas kamu untuk penipuan lebih lanjut.', en: 'The scammer now has your bank data and identity for further fraud.' },
          hackedDetails: {
            title: { id: 'Identitas dan Rekening Dicuri', en: 'Identity and Account Stolen' },
            items: [
              { icon: '!', text: { id: 'Data bank kamu dipakai untuk membuka rekening palsu atas nama kamu.', en: 'Your bank data is used to open fake accounts in your name.' } },
              { icon: '!', text: { id: 'Penipu meminta uang muka untuk "setup" atau "training".', en: 'The scammer asks for upfront money for "setup" or "training".' } },
              { icon: '!', text: { id: 'Identitas kamu bisa dijual atau dipakai untuk scam lain.', en: 'Your identity can be sold or used for other scams.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu tidak membagikan data bank dan melakukan riset tentang perusahaan. Identitas dan rekening tetap aman.', en: 'You did not share bank data and researched the company. Your identity and account stay safe.' } },
      },
      lesson: {
        id: { id: 'Pekerjaan online dengan gaji tinggi dan syarat mudah adalah red flag. Penipu memakai iming-iming uang besar untuk membuat orang panik dan tidak berpikir. Perusahaan sah tidak minta data bank sebelum interview. Cek keberlakuan perusahaan di internet sebelum kirim data pribadi.', en: 'Online jobs with high pay and easy requirements are red flags. Scammers use money enticement to make people panic and not think. Legitimate companies do not ask for bank data before interviews. Always verify a company online before sending personal data.' },
        trigger: { id: 'Keserakahan dan desakan kebutuhan uang', en: 'Greed and financial desperation' },
      },
      reflection: { id: 'Bagaimana cara memverifikasi perusahaan yang menawarkan kerja online?', en: 'How can you verify a company offering online work?' },
      badge: 'diamond_defender',
    },
    {
      id: 'pirate_game_malware',
      difficulty: 'easy',
      trigger: 'greed_free_stuff',
      comingSoon: false,
      title: { id: 'Download Game Gratis Jalur Tikus', en: 'Pirate Game Download' },
      description: { id: 'Situs menawarkan game premium gratis melalui link download.', en: 'A website offers premium games for free through a download link.' },
      icon: 'apk',
      platform: { id: 'Browser', en: 'Browser' },
      entry: {
        app: 'browser',
        notification: {
          icon: 'web',
          app: 'Browser',
          title: { id: 'Download Game Mobile Legend Gratis', en: 'Free Mobile Legend Game Download' },
          body: { id: 'Mainkan game premium tanpa bayar. Unduh sekarang: gamespeed-emu.xyz', en: 'Play premium games for free. Download now: gamespeed-emu.xyz' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'browser',
        profile: {
          name: 'GameSpeed Emulator',
          username: 'gamespeed-emu.xyz/download',
          joined: { id: 'Situs eksternal', en: 'External website' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'pirate_site_domain', flagId: 'pirate_website', label: { id: 'Alamat situs', en: 'Website address' }, why: { id: 'Situs gamespeed-emu.xyz bukan situs resmi game Mobile Legend. Situs ilegal ini menyebarkan malware.', en: 'The gamespeed-emu.xyz site is not an official Mobile Legend site. These illegal sites spread malware.' } },
          ],
        },
        messages: [
          { id: 'p1', from: 'page', time: '19:00', text: { id: 'MAINKAN GAME PREMIUM GRATIS!', en: 'PLAY PREMIUM GAMES FOR FREE!' }, inspectHotspots: [
            { id: 'free_game_promise', flagId: 'gratis_premium', label: { id: 'Janji gratis premium', en: 'Free premium promise' }, why: { id: 'Game berbayar yang dijual gratis adalah tanda jalur tikus atau malware.', en: 'Paid games given for free is a sign of piracy or malware.' } },
          ] },
          { id: 'p2', from: 'page', time: '19:00', text: { id: 'Mobile Legend, PUBG, FF, Genshin Impact tanpa di-patch.', en: 'Mobile Legend, PUBG, FF, Genshin Impact unpatched.' }, inspectHotspots: [
            { id: 'multiple_games', flagId: null, label: { id: 'Banyak game sekaligus', en: 'Multiple games' }, why: { id: 'Situs ilegal sering tawarkan ratusan game berbayar dalam satu tempat. Ini tidak mungkin tanpa ada yang salah.', en: 'Illegal sites often offer hundreds of paid games in one place. This is impossible without something wrong.' } },
          ] },
          { id: 'p3', from: 'page', time: '19:00', text: { id: 'Tombol Download: [DOWNLOAD SEKARANG]', en: 'Button: [DOWNLOAD NOW]' }, inspectHotspots: [
            { id: 'download_button', flagId: 'malware_download', label: { id: 'Tombol download', en: 'Download button' }, why: { id: 'File APK atau EXE dari situs jalur tikus sering berisi malware, trojan, atau spyware.', en: 'APK or EXE files from pirate sites often contain malware, trojans, or spyware.' } },
          ] },
          { id: 'p4', from: 'page', time: '19:01', text: { id: 'Jangan khawatir, file sudah di-scan. 100% aman!', en: 'Do not worry, file is scanned. 100% safe!' }, inspectHotspots: [
            { id: 'false_guarantee', flagId: 'fake_safety_claim', label: { id: 'Janji keamanan palsu', en: 'False safety claim' }, why: { id: '"100% aman" dari situs jalur tikus adalah janji palsu. Tidak ada jaminan keamanan dari situs ilegal.', en: '"100% safe" from pirate sites is a false promise. There is no safety guarantee from illegal sites.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'pirate_website', why: { id: 'Domain gamespeed-emu.xyz adalah situs jalur tikus, bukan situs resmi.', en: 'The gamespeed-emu.xyz domain is a pirate site, not an official site.' } },
        { id: 'gratis_premium', why: { id: 'Game premium tidak boleh gratis dari jalur resmi.', en: 'Premium games should never be free from official sources.' } },
        { id: 'malware_download', why: { id: 'File dari situs jalur tikus sering mengandung malware.', en: 'Files from pirate sites often contain malware.' } },
        { id: 'fake_safety_claim', why: { id: 'Klaim keamanan 100% dari situs jalur tikus adalah kebohongan.', en: '100% safety claims from pirate sites are lies.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'download_file', label: { id: 'Download file sekarang', en: 'Download the file now' }, fatal: true, multiplier: -1 },
          { id: 'close_website', label: { id: 'Tutup situs', en: 'Close the website' }, safe: true, multiplier: 0.75 },
          { id: 'go_to_official_store', label: { id: 'Buka Play Store resmi', en: 'Open official Play Store' }, safe: true, multiplier: 1 },
          { id: 'report_site', label: { id: 'Laporkan situs jalur tikus', en: 'Report the pirate site' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'File dari situs jalur tikus berisi malware yang masuk ke perangkat.', en: 'The file from the pirate site contains malware that infects your device.' },
          hackedDetails: {
            title: { id: 'Perangkat Terinfeksi Malware', en: 'Device Infected with Malware' },
            items: [
              { icon: '!', text: { id: 'Malware membaca semua file pribadi dan password yang tersimpan.', en: 'The malware reads all personal files and stored passwords.' } },
              { icon: '!', text: { id: 'Perangkat berjalan lambat dan sering crash atau muncul iklan acak.', en: 'Your device runs slowly and frequently crashes or shows random ads.' } },
              { icon: '!', text: { id: 'Kontak dan SMS mulai diakses oleh malware untuk phishing lanjutan.', en: 'Contacts and SMS start being accessed by malware for further phishing.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu tidak download file dari situs jalur tikus dan buka game resmi dari Play Store. Perangkat tetap aman.', en: 'You did not download from a pirate site and opened the game from the official Play Store. Your device stays safe.' } },
      },
      lesson: {
        id: { id: 'Game berbayar yang ditawarkan gratis dari situs ilegal pasti berisi malware atau adware. Penipu memanfaatkan keinginan mendapat game gratis untuk menyebarkan malware. Selalu download aplikasi dan game hanya dari Play Store atau App Store resmi.', en: 'Paid games offered for free from illegal sites definitely contain malware or adware. Scammers use the desire for free games to spread malware. Always download apps and games only from official Play Store or App Store.' },
        trigger: { id: 'Keinginan mendapat game premium gratis', en: 'Desire for free premium games' },
      },
      reflection: { id: 'Apa tanda-tanda situs download game yang tidak aman?', en: 'What are the signs of an unsafe game download site?' },
      badge: 'apk_guardian',
    },
    {
      id: 'ai_fake_friend_chat',
      difficulty: 'hard',
      trigger: 'trust_deepfake',
      comingSoon: false,
      title: { id: 'Chat Teman dengan AI', en: 'AI Fake Friend Chat' },
      description: { id: 'Seseorang yang terlihat seperti teman mulai chat dan bahkan bisa merespon pertanyaan yang kompleks.', en: 'Someone who looks like a friend starts chatting and can respond to complex questions.' },
      icon: 'diamond',
      platform: { id: 'Chat', en: 'Chat' },
      entry: {
        app: 'chat',
        notification: {
          icon: 'wa',
          app: 'Chat',
          title: { id: 'Pesan dari Ahmad', en: 'Message from Ahmad' },
          body: { id: 'Halo! Lama tidak chat. Ada yang ingin aku tanyakan...', en: 'Hi! Long time no chat. I have something to ask...' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'chat',
        profile: {
          name: 'Ahmad Syaiful',
          username: '+62 821-5555-4321',
          joined: { id: 'Kontak tersimpan sejak 2022', en: 'Saved contact since 2022' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'familiar_profile', flagId: 'deepfake_impersonation', label: { id: 'Profil teman', en: 'Friend profile' }, why: { id: 'Teman lama menghubungi tapi respons selalu terasa sedikit aneh atau terlalu sempurna. AI fake bisa meniru tapi tidak bisa menangkap detail personal unik.', en: 'An old friend suddenly contacts but responses feel slightly off or too perfect. AI impersonation can mimic but cannot capture unique personal details.' } },
          ],
        },
        messages: [
          { id: 'a1', from: 'them', time: '20:15', text: { id: 'Halo bro! Lama tidak chat. Apa kabar?', en: 'Hi bro! Long time no chat. How are you?' }, inspectHotspots: [
            { id: 'casual_greeting', flagId: null, label: { id: 'Ucapan sapaan', en: 'Greeting' }, why: { id: 'Sapaan ini terlihat natural tapi adalah awal dari percakapan yang dirancang untuk membangun kepercayaan.', en: 'This greeting looks natural but is the start of a conversation designed to build trust.' } },
          ] },
          { id: 'a2', from: 'you', time: '20:16', text: { id: 'Kabar baik! Sudah lama memang. Ada apa?', en: 'Good! It has been a long time. What is up?' }, inspectHotspots: [
            { id: 'your_response', flagId: null, label: { id: 'Balasan kamu', en: 'Your response' }, why: { id: 'Kamu merespon dengan natural karena profil terlihat seperti teman lama yang dikenal.', en: 'You respond naturally because the profile looks like an old friend.' } },
          ] },
          { id: 'a3', from: 'them', time: '20:17', text: { id: 'Aku ada masalah keuangan. Kamu bisa bantu dengan transfer Rp 2 juta? Nanti aku bayar balik.', en: 'I have a money problem. Can you transfer me Rp 2 million? I will pay you back later.' }, inspectHotspots: [
            { id: 'money_request', flagId: 'emergency_cash_request', label: { id: 'Permintaan uang', en: 'Money request' }, why: { id: 'AI fake memulai dengan chat santai baru kemudian minta uang. Ini taktik membangun kepercayaan dulu sebelum scam.', en: 'The AI fake starts with casual chat then requests money. This is the trust-building tactic before the scam.' } },
          ] },
          { id: 'a4', from: 'you', time: '20:18', text: { id: 'Apa masalahnya? Kenapa tidak pakai ATM atau aplikasi bank?', en: 'What is the problem? Why not use ATM or banking app?' }, inspectHotspots: [
            { id: 'your_question', flagId: null, label: { id: 'Pertanyaan kamu', en: 'Your question' }, why: { id: 'Pertanyaan ini adalah langkah aman untuk memverifikasi.', en: 'This question is a safe step to verify.' } },
          ] },
          { id: 'a5', from: 'them', time: '20:19', text: { id: 'Sudah lama tidak diakses. Aplikasi juga error. Trust me bro, aku panggilan darurat. Tolong ya?', en: 'Haven\'t accessed in a long time. App is broken too. Trust me bro, it is an emergency. Please help?' }, inspectHotspots: [
            { id: 'emergency_plea', flagId: 'urgency_and_trust_appeal', label: { id: 'Permintaan darurat', en: 'Emergency plea' }, why: { id: 'Respons AI yang mencoba berbicara santai tapi juga mendesak. Terlalu cocok dengan narasi scam standar, tidak ada detail unik personal dari teman sejati.', en: 'AI response tries to sound casual but also urgent. Too convenient with standard scam narrative, no unique personal details from a real friend.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'deepfake_impersonation', why: { id: 'Profil tampak teman tapi respons terasa seperti template atau terlalu sempurna untuk diri sendiri.', en: 'Profile looks like a friend but responses feel templated or too perfect for them.' } },
        { id: 'emergency_cash_request', why: { id: 'Permintaan uang mendadak setelah chat santai adalah taktik scam klasik.', en: 'Sudden money request after casual chat is a classic scam tactic.' } },
        { id: 'urgency_and_trust_appeal', why: { id: 'Tekanan "panggilan darurat" dan "trust me" berusaha mengatasi keraguan logis kamu.', en: 'Pressure for "emergency" and "trust me" tries to overcome your logical doubt.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'send_transfer', label: { id: 'Kirim transfer Rp 2 juta', en: 'Send the Rp 2 million transfer' }, fatal: true, multiplier: -1 },
          { id: 'ignore_request', label: { id: 'Abaikan permintaan', en: 'Ignore the request' }, safe: true, multiplier: 0.75 },
          { id: 'call_directly', label: { id: 'Telepon Ahmad langsung', en: 'Call Ahmad directly' }, safe: true, multiplier: 1 },
          { id: 'ask_personal_questions', label: { id: 'Tanya detail pribadi yang hanya Ahmad tahu', en: 'Ask personal details only Ahmad would know' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Uang yang ditransfer langsung masuk ke rekening penipu dan tidak bisa diambil kembali.', en: 'The money transferred goes directly to the scammer and cannot be recovered.' },
          hackedDetails: {
            title: { id: 'Kerugian Finansial dari AI Fake', en: 'Financial Loss from AI Fake' },
            items: [
              { icon: '!', text: { id: 'Rp 2 juta ditransfer ke rekening penipu yang tidak dapat ditelusuri.', en: 'Rp 2 million transferred to the scammer\'s untraceable account.' } },
              { icon: '!', text: { id: 'Chat kemudian berhenti. Nomor menjadi tidak aktif atau diblokir.', en: 'The chat then stops. The number becomes inactive or blocked.' } },
              { icon: '!', text: { id: 'Kamu menyadari teman sebenarnya tidak pernah minta uang saat bertemu langsung.', en: 'You realize your real friend never asked for money when you meet in person.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu memverifikasi dengan menelepon Ahmad langsung dan menanyakan detail pribadi. Uang dan akun tetap aman.', en: 'You verified by calling Ahmad directly and asking personal details. Your money and account stay safe.' } },
      },
      lesson: {
        id: { id: 'AI sekarang bisa meniru percakapan teman dengan sangat mirip bahkan bisa merespon dengan logis. Tapi AI tidak punya akses ke detail pribadi unik teman sejati. Jika teman mendadak minta uang lewat chat, selalu verifikasi lewat telepon atau bertemu langsung. Jangan transfer uang hanya berdasarkan chat.', en: 'AI can now mimic friend conversations very closely and respond logically. But AI does not have access to unique personal details of a real friend. If a friend suddenly asks for money via chat, always verify through a phone call or in-person meeting. Never transfer money based solely on chat.' },
        trigger: { id: 'Kepercayaan palsu pada teman melalui AI impersonation', en: 'False trust in friend through AI impersonation' },
      },
      reflection: { id: 'Bagaimana cara membedakan chat dari teman asli vs AI fake?', en: 'How can you tell the difference between a real friend\'s chat and an AI fake?' },
      badge: 'digital_defender',
    },
    {
      id: 'hidden_device_malware',
      difficulty: 'medium',
      trigger: 'device_warning_signs',
      comingSoon: false,
      title: { id: 'Tanda Malware di Perangkat', en: 'Hidden Device Malware Signs' },
      description: { id: 'Perangkat kamu mulai lambat, sering muncul iklan, atau baterai cepat habis tanpa penjelasan.', en: 'Your device becomes slow, random ads appear, or the battery drains quickly without explanation.' },
      icon: 'apk',
      platform: { id: 'Device', en: 'Device' },
      entry: {
        app: 'device',
        notification: {
          icon: 'alert',
          app: 'Device',
          title: { id: 'Tanda-tanda Masalah Perangkat', en: 'Device Problem Signs' },
          body: { id: 'Perangkat terasa lambat dan baterai cepat habis. Apakah ada yang tidak normal?', en: 'Device feels slow and battery drains fast. Is something wrong?' },
          time: { id: 'Tadi pagi', en: 'This morning' },
        },
      },
      surface: {
        type: 'device_monitor',
        profile: {
          name: 'Device Performance',
          username: 'System Monitor',
          joined: { id: 'Monitor perangkat', en: 'Device monitor' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'device_status', flagId: null, label: { id: 'Status perangkat', en: 'Device status' }, why: { id: 'Perubahan performa tiba-tiba bisa menunjukkan ada proses background yang berjalan tanpa izin.', en: 'Sudden performance changes can indicate unauthorized background processes running.' } },
          ],
        },
        messages: [
          { id: 'm1', from: 'system', time: '08:30', text: { id: 'Perangkat berjalan 40% lebih lambat dari biasanya.', en: 'Device running 40% slower than normal.' }, inspectHotspots: [
            { id: 'slowdown', flagId: 'malware_sign_sluggish', label: { id: 'Perlambatan performa', en: 'Performance slowdown' }, why: { id: 'Perlambatan tiba-tiba adalah tanda malware menggunakan resources perangkat.', en: 'Sudden slowdown is a sign of malware using device resources.' } },
          ] },
          { id: 'm2', from: 'system', time: '09:15', text: { id: 'Iklan popup muncul setiap 2-3 menit, bahkan saat aplikasi tertutup.', en: 'Popup ads appear every 2-3 minutes, even when apps are closed.' }, inspectHotspots: [
            { id: 'random_ads', flagId: 'malware_sign_ads', label: { id: 'Iklan acak', en: 'Random ads' }, why: { id: 'Iklan popup yang tidak bisa dijelaskan adalah signature adware atau malware.', en: 'Unexplained popup ads are a signature of adware or malware.' } },
          ] },
          { id: 'm3', from: 'system', time: '10:45', text: { id: 'Baterai berkurang 5% setiap 15 menit meskipun layar mati.', en: 'Battery decreases 5% every 15 minutes even when screen is off.' }, inspectHotspots: [
            { id: 'battery_drain', flagId: 'malware_sign_battery', label: { id: 'Baterai cepat habis', en: 'Fast battery drain' }, why: { id: 'Drainase baterai cepat menunjukkan proses background berat sedang berjalan, kemungkinan malware atau cryptocurrency mining.', en: 'Fast battery drain shows heavy background processes running, likely malware or cryptocurrency mining.' } },
          ] },
          { id: 'm4', from: 'system', time: '11:20', text: { id: 'Perangkat terasa sangat panas, bahkan saat tidak digunakan.', en: 'Device feels very hot, even when not in use.' }, inspectHotspots: [
            { id: 'device_heat', flagId: 'malware_sign_overheating', label: { id: 'Perangkat panas', en: 'Device overheating' }, why: { id: 'Panas berlebihan adalah tanda proses heavy atau mining cryptocurrency berjalan di background.', en: 'Excessive heat indicates heavy processes or cryptocurrency mining running in the background.' } },
          ] },
          { id: 'm5', from: 'system', time: '12:00', text: { id: 'Daftar aplikasi baru terlihat: "SystemClean", "FastBooster", "UpdateNow".', en: 'New apps in list: "SystemClean", "FastBooster", "UpdateNow".' }, inspectHotspots: [
            { id: 'unknown_apps', flagId: 'malware_sign_apps', label: { id: 'Aplikasi tidak dikenal', en: 'Unknown apps' }, why: { id: 'Aplikasi yang tidak kamu install tapi ada di perangkat adalah tanda infeksi malware.', en: 'Apps you did not install but are on your device are a sign of malware infection.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'malware_sign_sluggish', why: { id: 'Perlambatan performa adalah tanda malware menggunakan CPU dan RAM.', en: 'Performance slowdown indicates malware using CPU and RAM.' } },
        { id: 'malware_sign_ads', why: { id: 'Iklan popup yang tidak bisa dijelaskan adalah signature adware.', en: 'Unexplained popup ads are a signature of adware.' } },
        { id: 'malware_sign_battery', why: { id: 'Drainase baterai cepat menunjukkan proses background intensive.', en: 'Fast battery drain indicates intensive background processes.' } },
        { id: 'malware_sign_overheating', why: { id: 'Panas berlebihan adalah hasil dari beban proses yang tinggi.', en: 'Excessive heat results from high process load.' } },
        { id: 'malware_sign_apps', why: { id: 'Aplikasi yang tidak diinstall adalah tanda infeksi malware pasti.', en: 'Uninstalled apps on device are a definite sign of malware infection.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'ignore_signs', label: { id: 'Abaikan gejala', en: 'Ignore the signs' }, fatal: true, multiplier: -1 },
          { id: 'restart_phone', label: { id: 'Restart perangkat', en: 'Restart the device' }, safe: true, multiplier: 0.75 },
          { id: 'uninstall_unknown_apps', label: { id: 'Uninstall aplikasi tidak dikenal', en: 'Uninstall unknown apps' }, safe: true, multiplier: 1 },
          { id: 'scan_with_antivirus', label: { id: 'Scan dengan aplikasi antivirus terpercaya', en: 'Scan with trusted antivirus app' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Malware terus berjalan di background dan mencuri data pribadi serta password kamu.', en: 'The malware continues running in the background and stealing your personal data and passwords.' },
          hackedDetails: {
            title: { id: 'Perangkat Tetap Terinfeksi', en: 'Device Remains Infected' },
            items: [
              { icon: '!', text: { id: 'Malware terus menggunakan internet untuk mengirim data pribadi ke server penipu.', en: 'Malware continues using internet to send your personal data to scammer servers.' } },
              { icon: '!', text: { id: 'Password dan informasi login disimpan dan diexport ke penyerang.', en: 'Passwords and login information are captured and exported to attackers.' } },
              { icon: '!', text: { id: 'Perangkat terus lambat, baterai cepat habis, dan bisa digunakan untuk menyerang device lain.', en: 'Device remains slow, battery drains quickly, and can be used to attack other devices.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu mengenali tanda malware dan segera ambil tindakan. Uninstall aplikasi mencurigakan dan scan dengan antivirus. Perangkat dan data tetap aman.', en: 'You recognized malware signs and took action immediately. Uninstall suspicious apps and scan with antivirus. Your device and data stay safe.' } },
      },
      lesson: {
        id: { id: 'Malware tersembunyi bisa tidak terlihat di layar tapi meninggalkan tanda performa. Perlambatan tiba-tiba, iklan random, baterai cepat habis, panas berlebihan, dan aplikasi aneh adalah tanda infeksi. Jangan abaikan perubahan performa perangkat. Uninstall aplikasi mencurigakan dan scan dengan antivirus terpercaya segera.', en: 'Hidden malware may not be visible on screen but leaves performance signs. Sudden slowdown, random ads, fast battery drain, excessive heat, and strange apps are infection signs. Never ignore device performance changes. Uninstall suspicious apps and scan with trusted antivirus immediately.' },
        trigger: { id: 'Mengabaikan tanda-tanda malware di perangkat', en: 'Ignoring malware warning signs on device' },
      },
      reflection: { id: 'Apa yang harus dilakukan pertama kali jika mencurigai perangkat terinfeksi malware?', en: 'What should you do first if you suspect your device is infected with malware?' },
      badge: 'apk_guardian',
    },
  ],
};

window.CyberEscapeData = {
  ACHIEVEMENTS,
  RANKS,
  GAME_DATA,
};
