/* =============================================================
   Cyber Escape Data
   Static case, achievement, and rank definitions.
   ============================================================= */

// ===== ACHIEVEMENTS =====
const ACHIEVEMENTS = [
  { id: 'otp_sentinel', icon: 'OTP', title: { id: 'OTP Sentinel', en: 'OTP Sentinel' }, desc: { id: 'Menolak membagikan kode OTP dan memverifikasi lewat jalur aman', en: 'Refused to share an OTP and verified through a safe channel' } },
  { id: 'apk_guardian', icon: 'APK', title: { id: 'APK Guardian', en: 'APK Guardian' }, desc: { id: 'Menghindari instalasi APK berbahaya dari chat', en: 'Avoided installing a dangerous APK from chat' } },
  { id: 'diamond_defender', icon: 'URL', title: { id: 'Diamond Defender', en: 'Diamond Defender' }, desc: { id: 'Mendeteksi halaman hadiah diamond palsu', en: 'Detected a fake diamond reward page' } },
  { id: 'privacy_guardian', icon: 'PII', title: { id: 'Privacy Guardian', en: 'Privacy Guardian' }, desc: { id: 'Menolak membagikan alamat lengkap dan nomor KK ke chat tidak resmi', en: 'Refused to share full address and family card number in an unofficial chat' } },
  { id: 'job_scam_buster', icon: 'JOB', title: { id: 'Job Scam Buster', en: 'Job Scam Buster' }, desc: { id: 'Menghindari lowongan luar negeri palsu yang meminta biaya dan data sensitif', en: 'Avoided a fake overseas job offer that requested payment and sensitive data' } },
  { id: 'mod_integrity_guard', icon: 'MOD', title: { id: 'Mod Integrity Guard', en: 'Mod Integrity Guard' }, desc: { id: 'Memeriksa file mod dengan teliti dan mendeteksi file tambahan mencurigakan', en: 'Carefully inspected mod files and detected suspicious extra files' } },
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
      id: 'free_sprei_data_scam',
      difficulty: 'hard',
      trigger: 'free_reward_and_data_harvest',
      comingSoon: false,
      title: { id: 'Bagi-Bagi Sprei Gratis', en: 'Free Bedsheet Giveaway' },
      description: { id: 'Akun chat mengaku bagi-bagi sprei gratis, tetapi meminta alamat lengkap dan nomor KK.', en: 'A chat account claims to give away free bedsheets but asks for full address and family card number.' },
      icon: '💬',
      platform: { id: 'Chat', en: 'Chat' },
      entry: {
        app: 'chat',
        notification: {
          icon: 'wa',
          app: 'Promo Rumah Nyaman',
          title: { id: 'Selamat! Kamu dapat sprei gratis', en: 'Congrats! You got free bedsheets' },
          body: { id: 'Isi data sekarang: nama, alamat lengkap, dan nomor KK.', en: 'Fill your data now: full name, full address, and family card number.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'chat',
        profile: {
          name: 'Admin Promo Sprei',
          username: '+62 896-4477-1021',
          avatarImage: './assets/icons/profile-sprei-scam.png',
          joined: { id: 'Kontak tidak dikenal', en: 'Unknown contact' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'unknown_profile', flagId: 'unknown_sender', label: { id: 'Profil pengirim', en: 'Sender profile' }, why: { id: 'Pengirim tidak dikenal dan tidak terverifikasi. Hadiah seharusnya dari akun resmi yang jelas.', en: 'The sender is unknown and unverified. Legitimate giveaways should come from clearly official accounts.' } },
          ],
        },
        messages: [
          { id: 's1', from: 'them', time: '17:10', text: { id: 'Halo kak, selamat terpilih program bagi-bagi sprei premium gratis!', en: 'Hi, congratulations! You were selected for our free premium bedsheet giveaway!' }, inspectHotspots: [
            { id: 'too_good_offer', flagId: 'too_good_offer', label: { id: 'Penawaran hadiah', en: 'Giveaway offer' }, why: { id: 'Hadiah besar tanpa syarat yang jelas biasanya dipakai sebagai umpan.', en: 'A big reward without clear conditions is often used as bait.' } },
          ] },
          { id: 's2', from: 'them', time: '17:11', text: { id: 'Cukup kirim nama lengkap, alamat lengkap, nomor KK, dan foto KTP agar kurir bisa proses.', en: 'Just send your full name, full address, family card number, and ID photo so the courier can process it.' }, inspectHotspots: [
            { id: 'asks_kk', flagId: 'asks_sensitive_data', label: { id: 'Permintaan data KK/KTP', en: 'Family card/ID request' }, why: { id: 'Nomor KK dan foto KTP adalah data sangat sensitif yang bisa dipakai pencurian identitas.', en: 'Family card number and ID photo are highly sensitive data that can be used for identity theft.' } },
          ] },
          { id: 's3', from: 'them', time: '17:11', text: { id: 'Batas klaim 10 menit, kalau lewat hadiah dialihkan.', en: 'Claim deadline is 10 minutes, otherwise the reward will be reassigned.' }, inspectHotspots: [
            { id: 'time_pressure', flagId: 'urgency_pressure', label: { id: 'Tekanan waktu', en: 'Time pressure' }, why: { id: 'Tekanan waktu sengaja dibuat agar korban tidak sempat berpikir kritis.', en: 'Time pressure is intentionally used so victims cannot think critically.' } },
          ] },
          { id: 's4', from: 'them', time: '17:12', text: { id: 'Isi di link ini juga ya: bit.ly/sprei-gr4tis', en: 'Fill this link too: bit.ly/sprei-gr4tis' }, inspectHotspots: [
            { id: 'short_link', flagId: 'suspicious_link', label: { id: 'Link singkat mencurigakan', en: 'Suspicious short link' }, why: { id: 'Link singkat menyamarkan domain tujuan sehingga sulit diverifikasi keasliannya.', en: 'Short links hide the destination domain, making authenticity harder to verify.' } },
          ] },
          { id: 's5', from: 'you', time: '17:12', text: { id: 'Kirim info resmi programnya dong.', en: 'Please send the official program info first.' }, inspectHotspots: [
            { id: 'verify_step', flagId: null, label: { id: 'Langkah verifikasi', en: 'Verification step' }, why: { id: 'Meminta bukti resmi adalah langkah aman, bukan red flag.', en: 'Asking for official proof is a safe action, not a red flag.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'unknown_sender', why: { id: 'Akun pengirim tidak dikenal dan tidak terverifikasi.', en: 'The sender account is unknown and unverified.' } },
        { id: 'too_good_offer', why: { id: 'Iming-iming hadiah gratis berlebihan adalah taktik umpan.', en: 'An exaggerated free reward is a bait tactic.' } },
        { id: 'asks_sensitive_data', why: { id: 'Meminta nomor KK/KTP/alamat lengkap adalah pengumpulan data pribadi berisiko tinggi.', en: 'Requesting family card number/ID/full address is high-risk personal data harvesting.' } },
        { id: 'urgency_pressure', why: { id: 'Batas waktu palsu mendorong keputusan tergesa-gesa.', en: 'A fake deadline pushes rushed decisions.' } },
        { id: 'suspicious_link', why: { id: 'Link singkat menyembunyikan situs tujuan yang bisa berbahaya.', en: 'A short link can hide a dangerous destination site.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'send_data', label: { id: 'Kirim alamat lengkap + nomor KK', en: 'Send full address + family card number' }, fatal: true, multiplier: -1 },
          { id: 'send_address_only', label: { id: 'Kirim alamat saja dulu', en: 'Send only the address first' }, safe: true, multiplier: 0.75 },
          { id: 'decline_and_block', label: { id: 'Tolak, blokir akun, dan jangan isi link', en: 'Refuse, block the account, and do not open the link' }, safe: true, multiplier: 1 },
          { id: 'verify_official_channel', label: { id: 'Verifikasi lewat kanal resmi brand dulu', en: 'Verify through the brand official channel first' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Data pribadi yang kamu kirim dipakai untuk penyalahgunaan identitas.', en: 'The personal data you sent is used for identity misuse.' },
          hackedDetails: {
            title: { id: 'Data Pribadi Disalahgunakan', en: 'Personal Data Misused' },
            items: [
              { icon: '!', text: { id: 'Alamat lengkap dan nomor KK dipakai membuat pendaftaran layanan palsu.', en: 'Your full address and family card number are used for fake service registrations.' } },
              { icon: '!', text: { id: 'Data identitas berpotensi dijual ke pelaku scam lain.', en: 'Your identity data may be sold to other scam actors.' } },
              { icon: '!', text: { id: 'Kamu bisa jadi target penipuan lanjutan yang lebih meyakinkan.', en: 'You can become a target for more convincing follow-up scams.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu tidak membagikan data pribadi sensitif dan memilih verifikasi lewat kanal resmi.', en: 'You did not share sensitive personal data and chose to verify through an official channel.' } },
      },
      lesson: {
        id: { id: 'Penipu sering memakai iming-iming hadiah gratis untuk memanen data pribadi. Alamat lengkap, nomor KK, dan foto identitas jangan dibagikan lewat chat acak. Selalu verifikasi program promo dari kanal resmi.', en: 'Scammers often use free giveaway promises to harvest personal data. Never share your full address, family card number, or identity photos through random chats. Always verify promotions via official channels.' },
        trigger: { id: 'Iming-iming gratis dan panik waktu', en: 'Free reward lure and time panic' },
      },
      reflection: { id: 'Data pribadi apa saja yang tidak boleh kamu kirim ke chat tidak resmi?', en: 'Which personal data should you never send to an unofficial chat?' },
      badge: 'privacy_guardian',
    },
    {
      id: 'paid_overseas_job_scam',
      difficulty: 'hard',
      trigger: 'dream_job_and_urgency',
      comingSoon: false,
      title: { id: 'Lowongan Berbayar Palsu', en: 'Fake Paid Job Offer' },
      description: { id: 'Recruiter tidak dikenal menawarkan kerja luar negeri, lalu meminta biaya proses dan data sensitif.', en: 'An unknown recruiter offers an overseas job, then asks for processing fees and sensitive data.' },
      icon: '💻',
      platform: { id: 'Chat', en: 'Chat' },
      entry: {
        app: 'chat',
        notification: {
          icon: 'wa',
          app: 'HR Global FastTrack',
          title: { id: 'Lowongan luar negeri terbuka', en: 'Overseas job opening' },
          body: { id: 'Gaji tinggi, syarat mudah. Respon sekarang.', en: 'High salary, easy requirements. Reply now.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'chat',
        profile: {
          name: 'Recruiter Internasional',
          username: '+62 858-2111-9022',
          joined: { id: 'Kontak baru', en: 'New contact' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'job_profile', flagId: 'unknown_recruiter', label: { id: 'Profil recruiter', en: 'Recruiter profile' }, why: { id: 'Akun recruiter resmi biasanya punya identitas perusahaan jelas, bukan nomor acak tanpa website resmi.', en: 'Official recruiters usually have clear company identity, not random numbers without an official website.' } },
          ],
        },
        messages: [
          { id: 'j1', from: 'them', time: '09:10', text: { id: 'Kami buka lowongan kerja luar negeri cepat berangkat.', en: 'We have an overseas job opening with fast departure.' }, inspectHotspots: [
            { id: 'too_fast_departure', flagId: 'too_fast_process', label: { id: 'Janji berangkat cepat', en: 'Fast departure promise' }, why: { id: 'Proses kerja luar negeri resmi tidak instan dan harus lewat verifikasi dokumen bertahap.', en: 'Official overseas hiring is not instant and must pass staged document verification.' } },
          ] },
          { id: 'j2', from: 'them', time: '09:11', text: { id: 'Syarat: paru-paru sehat, ginjal sehat, tidak merokok/minum.', en: 'Requirements: healthy lungs, healthy kidneys, no smoking/drinking.' }, inspectHotspots: [
            { id: 'medical_claim', flagId: null, label: { id: 'Syarat kesehatan', en: 'Health requirements' }, why: { id: 'Syarat kesehatan bisa ada di lowongan asli, jadi ini bukan red flag utama.', en: 'Health requirements can exist in real jobs, so this is not the main red flag.' } },
          ] },
          { id: 'j3', from: 'them', time: '09:12', text: { id: 'Transfer biaya administrasi 1.850.000 hari ini agar slot tidak hangus.', en: 'Transfer an administration fee of 1,850,000 today so your slot is not lost.' }, inspectHotspots: [
            { id: 'admin_fee', flagId: 'upfront_fee', label: { id: 'Biaya di muka', en: 'Upfront fee' }, why: { id: 'Meminta transfer biaya cepat sebelum proses resmi adalah pola umum penipuan lowongan kerja.', en: 'Requesting a fast transfer before official processing is a common fake-job pattern.' } },
          ] },
          { id: 'j4', from: 'them', time: '09:12', text: { id: 'Kirim juga foto KTP, paspor, kartu keluarga, dan selfie pegang KTP.', en: 'Also send your ID, passport, family card, and a selfie holding your ID.' }, inspectHotspots: [
            { id: 'identity_bundle', flagId: 'identity_harvest', label: { id: 'Permintaan bundel identitas', en: 'Identity bundle request' }, why: { id: 'Kombinasi data ini sangat berbahaya karena bisa dipakai untuk impersonasi dan pinjaman ilegal.', en: 'This data combination is very dangerous and can be used for impersonation and illegal loans.' } },
          ] },
          { id: 'j5', from: 'them', time: '09:13', text: { id: 'Jika 30 menit tidak transfer, slot dialihkan ke kandidat lain.', en: 'If you do not transfer in 30 minutes, the slot goes to another candidate.' }, inspectHotspots: [
            { id: 'job_urgency', flagId: 'urgency_pressure', label: { id: 'Deadline palsu', en: 'Fake deadline' }, why: { id: 'Tekanan waktu dipakai untuk mencegah korban mengecek legalitas recruiter.', en: 'Time pressure is used to stop victims from checking recruiter legitimacy.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'unknown_recruiter', why: { id: 'Recruiter tidak punya identitas perusahaan resmi yang bisa diverifikasi.', en: 'The recruiter has no verifiable official company identity.' } },
        { id: 'upfront_fee', why: { id: 'Permintaan biaya administrasi di muka adalah sinyal kuat penipuan.', en: 'An upfront administration fee request is a strong scam signal.' } },
        { id: 'identity_harvest', why: { id: 'Permintaan dokumen identitas lengkap berisiko tinggi disalahgunakan.', en: 'Requesting complete identity documents has high misuse risk.' } },
        { id: 'urgency_pressure', why: { id: 'Deadline sempit memaksa keputusan panik.', en: 'A short deadline pushes panic decisions.' } },
        { id: 'too_fast_process', why: { id: 'Janji proses super cepat tanpa tahapan resmi tidak realistis.', en: 'A super-fast process promise without official stages is unrealistic.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'continue_chat', label: { id: 'Lanjut berinteraksi dan kirim data/biaya', en: 'Continue interacting and send data/payment' }, fatal: true, multiplier: -1 },
          { id: 'ignore_only', label: { id: 'Abaikan pesan saja', en: 'Ignore the message only' }, safe: true, multiplier: 0.75 },
          { id: 'verify_agency', label: { id: 'Cek legalitas recruiter di kanal resmi', en: 'Verify recruiter legality through official channels' }, safe: true, multiplier: 1 },
          { id: 'report_block', label: { id: 'Laporkan dan blokir akun recruiter', en: 'Report and block the recruiter account' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Biaya dan dokumenmu dipakai untuk penipuan lanjutan.', en: 'Your payment and documents are used for follow-up fraud.' },
          hackedDetails: {
            title: { id: 'Korban Lowongan Palsu', en: 'Fake Job Scam Victim' },
            items: [
              { icon: '!', text: { id: 'Uang administrasi hilang tanpa proses kerja nyata.', en: 'The administration fee is lost with no real hiring process.' } },
              { icon: '!', text: { id: 'Dokumen identitasmu berisiko dipakai membuka akun/pinjaman ilegal.', en: 'Your identity documents may be used to open illegal accounts/loans.' } },
              { icon: '!', text: { id: 'Data kontakmu masuk daftar target scam berikutnya.', en: 'Your contact data is added to future scam target lists.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu tidak membayar biaya di muka dan memverifikasi legalitas lowongan dari sumber resmi.', en: 'You did not pay an upfront fee and verified the vacancy legitimacy through official sources.' } },
      },
      lesson: {
        id: { id: 'Lowongan kerja palsu sering memakai iming-iming gaji besar, proses cepat, lalu meminta biaya awal serta dokumen sensitif. Jangan transfer uang atau kirim dokumen sebelum legalitas recruiter terbukti di kanal resmi.', en: 'Fake job offers often use high-salary promises, fast processing, then request upfront fees and sensitive documents. Never transfer money or send documents before recruiter legitimacy is verified through official channels.' },
        trigger: { id: 'Mimpi kerja cepat + tekanan waktu', en: 'Fast-job dream + time pressure' },
      },
      reflection: { id: 'Langkah apa yang harus kamu cek sebelum percaya lowongan luar negeri di chat?', en: 'What should you verify before trusting an overseas job offer in chat?' },
      badge: 'job_scam_buster',
    },
    {
      id: 'pvz_mod_extra_file',
      difficulty: 'medium',
      trigger: 'curiosity_and_trust_in_creator',
      comingSoon: false,
      title: { id: 'Mod PVZ Fusion Mencurigakan', en: 'Suspicious PVZ Fusion Mod' },
      description: { id: 'Saat ingin download mod PVZ Fusion, ada file tambahan yang tidak disebutkan creator.', en: 'While downloading a PVZ Fusion mod, you find extra files not mentioned by the creator.' },
      icon: '🎮',
      platform: { id: 'Browser', en: 'Browser' },
      entry: {
        app: 'browser',
        notification: {
          icon: 'ig',
          app: 'Game Mod Hub',
          title: { id: 'Download PVZ Fusion Mod tersedia', en: 'PVZ Fusion Mod download available' },
          body: { id: 'Periksa daftar file sebelum install.', en: 'Check the file list before installing.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'browser',
        profile: {
          name: 'PVZ Fusion Community',
          username: 'mods-pvzfusion-play.net/download',
          joined: { id: 'Halaman mirror komunitas', en: 'Community mirror page' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'mod_domain', flagId: 'unofficial_mirror', label: { id: 'Domain mirror', en: 'Mirror domain' }, why: { id: 'Mirror tidak resmi perlu dicek ekstra karena file bisa disisipi payload tambahan.', en: 'Unofficial mirrors need extra checks because files can include additional payloads.' } },
          ],
        },
        messages: [
          { id: 'p1', from: 'page', time: '11:01', text: { id: 'Paket download: PVZFusion_v2.4.zip, patch_notes.txt', en: 'Download pack: PVZFusion_v2.4.zip, patch_notes.txt' }, inspectHotspots: [
            { id: 'expected_files', flagId: null, label: { id: 'File yang diharapkan', en: 'Expected files' }, why: { id: 'Ini masih normal sesuai deskripsi mod.', en: 'This still looks normal and matches the mod description.' } },
          ] },
          { id: 'p2', from: 'page', time: '11:01', text: { id: 'File tambahan otomatis: installer-helper.exe', en: 'Auto-added extra file: installer-helper.exe' }, inspectHotspots: [
            { id: 'extra_exe', flagId: 'unexpected_executable', label: { id: 'File EXE tambahan', en: 'Extra EXE file' }, why: { id: 'File executable tambahan yang tidak disebut creator adalah red flag kuat.', en: 'An extra executable file not mentioned by the creator is a strong red flag.' } },
          ] },
          { id: 'p3', from: 'page', time: '11:02', text: { id: 'Agar game lancar, matikan antivirus lalu jalankan helper.', en: 'For smooth gameplay, disable antivirus and run the helper.' }, inspectHotspots: [
            { id: 'disable_av', flagId: 'disable_security', label: { id: 'Suruh matikan antivirus', en: 'Disable antivirus instruction' }, why: { id: 'Instruksi menonaktifkan proteksi adalah teknik umum malware agar lolos deteksi.', en: 'Instructions to disable protection are a common malware tactic to avoid detection.' } },
          ] },
          { id: 'p4', from: 'page', time: '11:02', text: { id: 'Checksum file utama tidak tersedia.', en: 'No checksum is provided for the main file.' }, inspectHotspots: [
            { id: 'no_checksum', flagId: 'no_integrity_proof', label: { id: 'Tidak ada checksum', en: 'No checksum' }, why: { id: 'Tanpa checksum/signature, integritas file sulit diverifikasi.', en: 'Without checksum/signature, file integrity is hard to verify.' } },
          ] },
          { id: 'p5', from: 'page', time: '11:03', text: { id: 'Klik download sekarang, link hanya aktif 5 menit.', en: 'Click download now, the link is active for only 5 minutes.' }, inspectHotspots: [
            { id: 'mod_urgency', flagId: 'urgency_pressure', label: { id: 'Tekanan waktu', en: 'Time pressure' }, why: { id: 'Tekanan waktu dipakai agar pengguna tidak sempat memeriksa file satu per satu.', en: 'Time pressure is used so users do not inspect files one by one.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'unofficial_mirror', why: { id: 'Sumber unduhan bukan kanal utama creator.', en: 'The download source is not the creator main channel.' } },
        { id: 'unexpected_executable', why: { id: 'Ada executable tambahan yang tidak diumumkan creator.', en: 'There is an extra executable not announced by the creator.' } },
        { id: 'disable_security', why: { id: 'Instruksi mematikan antivirus sangat berisiko.', en: 'Instructions to disable antivirus are highly risky.' } },
        { id: 'no_integrity_proof', why: { id: 'Tidak ada checksum/hash untuk cek keaslian file.', en: 'There is no checksum/hash to verify file authenticity.' } },
        { id: 'urgency_pressure', why: { id: 'Deadline pendek dipakai untuk mendorong keputusan impulsif.', en: 'A short deadline is used to push impulsive decisions.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'download_anyway', label: { id: 'Tetap download semua file', en: 'Download all files anyway' }, fatal: true, multiplier: -1 },
          { id: 'inspect_each_file', label: { id: 'Cari tahu detail setiap file dulu', en: 'Investigate each file in detail first' }, safe: true, multiplier: 1 },
          { id: 'stop_download', label: { id: 'Berhenti dan batal download', en: 'Stop and cancel the download' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'File tambahan menjalankan payload berbahaya di perangkatmu.', en: 'The extra file executes a malicious payload on your device.' },
          hackedDetails: {
            title: { id: 'Perangkat Terinfeksi File Mod', en: 'Device Infected by Mod File' },
            items: [
              { icon: '!', text: { id: 'Executable tambahan mengunduh komponen malware lain.', en: 'The extra executable downloads additional malware components.' } },
              { icon: '!', text: { id: 'Akun game dan browser berisiko dicuri lewat credential stealer.', en: 'Game and browser accounts are at risk through credential stealing.' } },
              { icon: '!', text: { id: 'Performa perangkat menurun karena proses tersembunyi berjalan terus.', en: 'Device performance drops due to hidden background processes.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu memeriksa integritas file dan tidak menjalankan file tambahan mencurigakan.', en: 'You checked file integrity and avoided running suspicious extra files.' } },
      },
      lesson: {
        id: { id: 'Saat download mod game, cek daftar file resmi dari creator, perhatikan file tambahan .exe, dan jangan pernah mematikan antivirus demi instalasi. Jika ada file tak dikenal, hentikan proses.', en: 'When downloading game mods, check the official file list from the creator, watch for extra .exe files, and never disable antivirus for installation. If unknown files appear, stop the process.' },
        trigger: { id: 'Penasaran cepat main mod', en: 'Curiosity to play the mod quickly' },
      },
      reflection: { id: 'Apa saja yang harus kamu cek sebelum menjalankan file mod dari internet?', en: 'What should you verify before running mod files from the internet?' },
      badge: 'mod_integrity_guard',
    },
  ],
};

window.CyberEscapeData = {
  ACHIEVEMENTS,
  RANKS,
  GAME_DATA,
};
