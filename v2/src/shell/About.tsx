import type { Txt } from '../engine/schema.ts';
import { useGame } from '../store/useGame.tsx';

const x = (id: string, en: string): Txt => ({ id, en });
const text = {
  title: x('Belajar mengenali penipuan dari dalam HP seseorang', 'Learn to spot scams from inside someone’s phone'),
  lead: x('Penipu menunggu saat kamu panik, sungkan, atau buru-buru. Cyber Escape menaruh kamu di momen itu, lalu membiarkan kamu memutuskan.', 'Scammers wait until you are panicking, being polite, or in a hurry. Cyber Escape puts you in that moment and lets you decide.'),
  classTitle: x('Untuk guru', 'For teachers'),
  steps: [
    x('Minta siswa memainkan satu kasus sendiri-sendiri atau berpasangan. Tidak perlu dijelaskan dulu.', 'Have students play one case alone or in pairs. No introduction needed.'),
    x('Bandingkan alasan yang mereka kirim ke Rani. Mana yang benar-benar bukti, dan mana yang cuma terasa meyakinkan?', 'Compare the reasons they sent to Rani. Which ones are real proof, and which only felt convincing?'),
    x('Mainkan ulang bersama di layar kelas, lalu cari titik yang membuat mereka terpancing.', 'Replay it together on the class screen and find the moment that got them.'),
  ],
  classNote: x('Mau membahas satu kasus tertentu? Nyalakan "Buka semua kasus" di Setelan, lalu pilih di Rapor. Hitungan mundurnya juga bisa diperpanjang atau dimatikan di sana.', 'Want to discuss one particular case? Turn on "Unlock all cases" in Settings, then pick it on the Progress page. You can also extend the countdown or turn it off there.'),
  offline: x('Wi-Fi kelasnya lemah? Buka game ini sekali saat jaringan bagus. Setelah itu bisa dimainkan tanpa internet, asal di perangkat dan browser yang sama.', 'Weak classroom Wi-Fi? Open the game once while the connection is good. After that it works without internet, as long as you use the same device and browser.'),
  dataTitle: x('Data kamu', 'Your data'),
  data: x('Game ini tidak meminta nama, nomor, atau kode apa pun. Nilai dan setelan disimpan di perangkat ini saja, dan bisa dihapus lewat Setelan.', 'This game never asks for a name, a number or any code. Scores and settings stay on this device, and you can erase them in Settings.'),
  fiction: x('Semua bank, nomor, dan orang di dalam cerita ini karangan. Kontak OJK 157 yang disebut di rapor adalah layanan sungguhan.', 'Every bank, number and person in the story is made up. OJK 157, mentioned in the report, is a real helpline.'),
};

export function About() {
  const { t } = useGame();
  return (
    <main className="prose">
      <h1 tabIndex={-1}>{t(text.title)}</h1>
      <p className="lead">{t(text.lead)}</p>
      <h2>{t(text.classTitle)}</h2>
      <ol>{text.steps.map(s => <li key={s.id}>{t(s)}</li>)}</ol>
      <p>{t(text.classNote)}</p>
      <p>{t(text.offline)}</p>
      <h2>{t(text.dataTitle)}</h2>
      <p>{t(text.data)}</p>
      <p>{t(text.fiction)}</p>
    </main>
  );
}
