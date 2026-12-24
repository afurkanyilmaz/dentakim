export type BlogFAQ = { question: string; answer: string };

/** Yazıda yararlanılan dış kaynak; sayfa sonunda ve şemada (citation) gösterilir. */
export type BlogSource = { title: string; publisher: string; url: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** Yayın tarihi — ISO (YYYY-MM-DD). */
  date: string;
  /** Son güncelleme; SEO için dateModified olarak kullanılır. */
  updatedAt?: string;
  readTime: string;
  /** Kategori — blog listesinde ve kartlarda gösterilir. */
  category?: string;
  /** lib/doctors.ts içindeki hekim slug'ı; yazar Person şemasına bağlanır. */
  authorSlug?: string;
  /** İlgili hizmet sayfası slug'ı — yazıdan hizmete iç bağlantı. */
  serviceSlug?: string;
  /** Yazıya özel WhatsApp mesajı; boşsa varsayılan kullanılır. */
  whatsappMessage?: string;
  /** Yazı sonunda gösterilen ve FAQPage şemasına giren sorular. */
  faqs?: BlogFAQ[];
  /** Dış kaynaklar; yalnızca gerçekten kontrol edilmiş sayfalar eklenir. */
  sources?: BlogSource[];
  /**
   * İçerik. Satır başına bir blok:
   *   "## Başlık"  → h2
   *   "- Madde"    → liste maddesi
   *   diğer        → paragraf
   */
  content: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "kucukcekmece-dis-fiyatlari",
    title: "Küçükçekmece Diş Fiyatları: Planlama ve Şeffaflık Rehberi",
    excerpt:
      "Küçükçekmece’de diş tedavisi maliyetlerini anlamak için nelere dikkat etmelisiniz? Dentakim’de ön görüşme ve net planlama ile bütçenizi netleştirin.",
    date: "2026-04-12",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    content: `
Kısa cevap: Diş tedavisi fiyatını yapılacak işlem, kullanılan malzeme, kaç diş veya implant gerektiği ve ek işlem ihtiyacı belirler. Bu yüzden telefonda veya internette verilen tek bir rakam yanıltıcı olabilir. Size özel tutar, muayeneden sonra yazılı tedavi planıyla netleşir.

## Nelere Göre Değişir?

İlk muayenede eksik görüntüleri, kemik yapısı, dişeti sağlığı ve kapanış ilişkisini değerlendiririz. Bu bulgular, ortodontik tedavi mi, cerrahi bir müdahale mi ya da daha muhafazakâr bir restoratif çözüm mü gerektiğini belirler. Aynı “implant veya dolgu” görünüm altında bile farklı klinik senaryolar vardır; bu yüzden internette gördüğünüz tek rakamı doğrudan kendi durumunuza uygun saymak doğru olmaz.

## Şeffaf Planlama

Dentakim’de ön görüşme ile hedefleri netleştirir, gerekiyorsa röntgen veya fotoğraf çekimleriyle tanı tamamlarız. Ortaya çıkan plan; randevular, beklenen süre ve ara kontroller dahil olarak adım adım yazılır. Böylece “sürpriz maliyet” riskini minimize edersiniz.

## Kurumsal Süreçler ve Ödeme Seçenekleri

Kurumsal anlaşmalar işveren politikalarına bağlı olarak değişebilir; yine de fatura ve plan özetimiz ile çoğu kurum başvurusunda gereken belgelere hızlıca ulaşırsınız. Taksit seçenekleri hakkında en güncel bilgi için iletişim hattımızdan veya yüz yüze randevu sırasında detayları paylaşıyoruz.

## Küçükçekmece’de Konfor Maliyeti

Sultan Murat Caddesi’ne yakın konumumuz sayesinde yol zamanını azaltarak randevunuza daha rahat yetişebilirsiniz. Aynı gün içinde birkaç küçük işlemi birleştirerek toplam seans sayısını düşürmek de hem zaman hem de ulaşım maliyetini optimize eder.

## Sonuç

Küçükçekmece diş fiyatları konusunda en doğru bilgi, size özel muayene sonrası oluşan plandır. Telefon veya WhatsApp üzerinden “ön görüşme” talep ederek süreci başlatabilirsiniz.
    `.trim(),
  },
  {
    slug: "kanal-tedavisi-sonrasi-agri-normal-mi",
    title: "Kanal Tedavisi Sonrası Ağrı Normal mi? Ne Zaman Kontrol Gerekir?",
    excerpt:
      "Kanal tedavisi sonrası hassasiyet, ısırırken ağrı ve şişlik: normal iyileşme ile uyarı işaretlerini ayırt edin. Küçükçekmece Dentakim rehberi.",
    date: "2026-05-01",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    content: `
Kısa cevap: Evet, kanal tedavisinden sonra birkaç gün süren hafif ağrı ve ısırırken hassasiyet genellikle normaldir. Ağrı günler geçtikçe azalmalıdır. Artıyorsa, zonkluyorsa veya şişlik ve ateş eşlik ediyorsa beklemeden kliniğinizi arayın.

## İlk 24–72 Saat: Hafif Hassasiyet Normaldir

Kanal tedavisinde kök kanalı temizlenirken çevre dokular hassaslaşabilir. Özellikle işlem sonrası ilk günlerde, ısırma sırasında “basınç ağrısı” ve sıcak-soğuk hassasiyeti görülebilir. Bu durum çoğu vakada birkaç gün içinde azalır.

## Ağrı Ne Zaman “Uyarı” Olur?

Aşağıdaki durumlar varsa kliniğinizle görüşmek iyi olur:

- Şiddeti giderek artan ağrı ve gece uykudan uyandırma
- Yüzde şişlik, dişetinde apse (sivilce gibi) oluşması
- Isırınca sanki diş “uzamış” hissi ve kapanışta erken temas
- Ateş veya genel halsizlik gibi sistemik bulgular

Bu belirtiler; yüksek kontak, kanal sisteminde kalan enfekte doku, çatlak diş veya geçici dolgunun sızdırması gibi nedenlerle ilişkili olabilir.

## Tedavi Sonrası Bakım İpuçları

İlk günlerde ilgili dişle sert gıdaları kırmamak, bölgeyi fazla zorlamamak ve hekimin önerdiği şekilde ağız bakımını sürdürmek önemlidir. Geçici dolgu varsa, “çok sert” veya “yapışkan” yiyeceklerle düşme riski artabilir.

## Dentakim’de Kontrol Yaklaşımı

Küçükçekmece Sultan Murat Caddesi’ndeki kliniğimizde, kanal tedavisi sonrası ağrıda önce kapanış (oklüzyon) kontrol edilir; gerekiyorsa dolgu yüzeyi ayarlanır. Şikayet devam ediyorsa radyolojik kontrol ile kök ucu bölgesi değerlendirilir. Hedef, dişi uzun vadeli fonksiyonla korumaktır.

## Sonuç

Kanal tedavisi sonrası kısa süreli hassasiyet çoğu zaman normaldir; ancak artan ağrı, şişlik veya ısırma ile keskin ağrı gibi belirtilerde kontrol önemlidir. Randevu için telefon veya WhatsApp üzerinden hızlıca ulaşabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Root Canal",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/21759-root-canal",
      },
      {
        title: "Root canal treatment",
        publisher: "NHS 111 Wales",
        url: "https://111.wales.nhs.uk/Rootcanaltreatment/",
      },
    ],
  },
  {
    slug: "zirkonyum-kaplama-kac-gun-surer",
    title: "Zirkonyum Kaplama Kaç Gün Sürer? Süreç ve Randevu Planı",
    excerpt:
      "Zirkonyum kaplama kaç seans sürer, ölçü ve prova aşamaları nasıl ilerler? Küçükçekmece Dentakim’de planlı protez süreci.",
    date: "2026-04-22",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    content: `
Kısa cevap: Zirkonyum kaplama çoğu vakada 1–2 haftada tamamlanır ve birkaç randevu gerektirir: muayene, dişlerin hazırlanması ve ölçü, prova, yapıştırma. Diş eti tedavisi, kanal tedavisi veya eski kaplamaların sökülmesi gerekiyorsa süre uzar.

Zirkonyum kaplama; estetik, dayanıklılık ve doğal ışık geçirgenliği nedeniyle sık tercih edilir. “Kaç günde biter?” sorusunun yanıtı; yapılacak diş sayısı, mevcut kronların sökülmesi, dişeti sağlığı ve laboratuvar süresine göre değişir. Bu yazıda süreci pratik bir şekilde anlatıyoruz.

## 1) Muayene ve Planlama

İlk randevuda dişeti sağlığı, kapanış ilişkisi ve restorasyon sınırları değerlendirilir. Gerekirse röntgen alınır. Eğer dişetinde iltihap varsa önce tedavi edilmesi, kaplama uyumunu ve uzun ömrü artırır.

## 2) Preparasyon ve Ölçü

Dişler minimal invaziv prensiple hazırlanır, ardından dijital tarama veya hassas ölçü alınır. Ön bölgede estetik önemli olduğundan, renk seçimi ve fotoğraf rehberliği yapılabilir.

## 3) Geçici Kaplama Dönemi

Laboratuvar aşamasında geçici kaplamalarla günlük yaşantınıza devam edersiniz. Bu dönemde kapanış ayarları ve konfor kontrol edilir.

## 4) Prova ve Yapıştırma

Zirkonyumların prova seansında kenar uyumu, renk, kontur ve temaslar kontrol edilir. Sonrasında uygun simantasyon ile kalıcı olarak yapıştırılır.

## Süreyi Uzatan Faktörler

Çok dişli köprü planları, dişeti seviyesinin düzenlenmesi, bruksizm (diş sıkma) veya ek tedavi ihtiyacı (kanal tedavisi/dolgu) süreyi uzatabilir. Bu nedenle muayenede adım adım takvim paylaşmak en doğrusudur.

## Dentakim’de Planlama

Küçükçekmece’de Dentakim’de hedefimiz, randevuların sayısını azaltacak şekilde süreci planlamak ve kontrol seanslarını netleştirmektir. Muayene ön görüşme ile size özel yol haritası oluşturabiliriz.
    `.trim(),
    sources: [
      {
        title: "Dental Crowns",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10923-dental-crowns",
      },
    ],
  },
  {
    slug: "cocuklarda-dis-curugu-nasil-onlenir",
    title: "Çocuklarda Diş Çürüğü Nasıl Önlenir? 7 Pratik Alışkanlık",
    excerpt:
      "Biberon çürüğü, ara öğün şekeri ve fırçalama rutini: çocuklarda çürüğü önlemek için günlük pratikler. Küçükçekmece Dentakim.",
    date: "2026-04-05",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    content: `
Kısa cevap: Çocuklarda çürüğü önlemenin temeli, günde iki kez florürlü macunla ebeveyn gözetiminde fırçalamak, şekerli atıştırmaları azaltmak ve gece biberonla süt veya meyve suyu vermemektir. İlk diş muayenesi en geç bir yaşında yapılmalıdır.

## 1) Gece Şekerli Sıvıları Bırakın

Uyku öncesi süt/ meyve suyu gibi şekerli içecekler ağızda uzun süre kaldığında çürük riski artar. Su ile bitirmek iyi bir adımdır.

## 2) Atıştırmayı “Sürekli” Yapmayın

Gün boyu sık sık atıştırmak, ağız pH’ının sürekli asidik kalmasına neden olur. Ara öğün sayısını azaltmak büyük fark yaratır.

## 3) Fırçalamayı Ebeveyn Yönetsin

Özellikle küçük yaşlarda motor beceriler tam gelişmediği için fırçalama ebeveyn kontrolünde olmalıdır. Düzenli rutin, davranışı kalıcı kılar.

## 4) Flor Uygulamalarını İhmal Etmeyin

Hekim kontrolünde flor vernik, mineyi güçlendirir ve başlangıç lezyonlarını stabilize edebilir. Yaşa göre protokol değişir.

## 5) Fissür Örtücü Düşünün

Azı dişlerinin çiğneme yüzeyi girintili çıkıntılıdır. Fissür örtücü, bu bölgelerde çürüğü azaltır.

## 6) Çürük Erken Yakalanırsa Dolgu Daha Küçük Olur

Erken muayene, minimal müdahale demektir. Ağrı oluşmadan önce tespit edilen lezyonlar çok daha kolay yönetilir.

## 7) İlk Muayeneyi Ertelemeyin

İlk dişler çıktıktan sonra veya en geç 1 yaş civarında kontrol, risk haritası oluşturmak için idealdir.

Dentakim’de çocuk dostu iletişimle, hem çocuğun kliniği güvenli bir alan olarak görmesini hem de ebeveynin net bir bakım planı almasını hedefliyoruz.
    `.trim(),
    sources: [
      {
        title: "Parents' Frequently Asked Questions",
        publisher: "American Academy of Pediatric Dentistry (AAPD)",
        url: "https://www.aapd.org/resources/parent/faq/",
      },
    ],
  },
  {
    slug: "seffaf-plak-mi-tel-mi",
    title: "Şeffaf Plak mı Tel mi? Ortodontide Doğru Seçim Nasıl Yapılır?",
    excerpt:
      "Şeffaf plak (aligner) ve braket karşılaştırması: uygun vaka, süre, hijyen ve yaşam tarzı. Küçükçekmece Dentakim rehberi.",
    date: "2026-03-10",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    content: `
Kısa cevap: Hafif ve orta düzensizliklerde, plağı düzenli takabilecek kişiler için şeffaf plak uygun olabilir. Karmaşık diş hareketlerinde tel daha öngörülebilir olabilir ve hastanın takmayı hatırlamasını gerektirmez. Seçim ortodontik muayeneden sonra yapılır.

Ortodontide iki popüler seçenek vardır: braket (tel) sistemleri ve şeffaf plaklar. Hangisinin “daha iyi” olduğu değil, hangisinin sizin vakanıza ve yaşam tarzınıza daha uygun olduğu önemlidir.

## Şeffaf Plak Avantajları

- Estetik görünüm
- Yemek yerken çıkarılabildiği için daha kolay hijyen
- Kontrollerin daha planlı ilerlemesi

Ancak plakların etkili olabilmesi için günlük önerilen süreyle takılması gerekir. Uyumsuz kullanım, sürenin uzamasına ve hedefin değişmesine yol açabilir.

## Braket (Tel) Avantajları

- Uyumu hastaya daha az bağlıdır (sabit sistem)
- Karmaşık hareketlerde güçlü kontrol sağlar
- Bazı vakalarda daha öngörülebilir mekanik avantaj sunar

Dezavantajı ise hijyenin daha fazla özen istemesidir; arayüz fırçaları ve düzenli temizlik şarttır.

## Kararı Ne Belirler?

Kapanış bozukluğu, dişlerin rotasyonu, yer darlığı ve çene ilişkisi kararın temelidir. Ayrıca iş/okul temposu, konuşma hassasiyeti ve estetik beklenti de değerlendirilir.

Küçükçekmece Dentakim’de muayenede fotoğraf ve ölçü analizi ile iki yöntemin artı-eksi yönlerini net şekilde anlatır, size uygun planı birlikte belirleriz.
    `.trim(),
    sources: [
      {
        title: "Braces vs. Clear Aligners",
        publisher: "American Association of Orthodontists",
        url: "https://aaoinfo.org/whats-trending/braces-vs-clear-aligners/",
      },
      {
        title: "Clear Aligners",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/clear-aligners",
      },
    ],
  },
  {
    slug: "implant-sonrasi-bakim",
    title: "İmplant Sonrası Bakım: İyileşme Döneminde 10 Altın Kural",
    excerpt:
      "İmplant sonrası şişlik, hijyen, sigara, beslenme ve kontrol randevuları: uzun ömürlü implant için bakım rehberi. Dentakim Küçükçekmece.",
    date: "2026-02-25",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    content: `
Kısa cevap: İmplanttan sonra ilk gün yumuşak ve ılık gıdalar tüketin, bölgeyi zorlamayın, sigara içmeyin ve verilen ilaçları hekiminizin önerdiği gibi kullanın. Uzun vadede implantı koruyan şey günlük ara yüz temizliği ve düzenli kontrollerdir.

## 1) İlk 24 Saat Sert Gıda ve Sıcak İçecekten Kaçının

Kanama ve ödem riskini azaltmak için yumuşak ve ılık gıdalar tercih edilir.

## 2) Sigara İyileşmeyi Zorlaştırır

Sigara, dolaşımı ve doku iyileşmesini olumsuz etkileyebilir. Özellikle ilk haftalar kritik dönemdir.

## 3) Hijyeni “Nazik” Şekilde Sürdürün

Diş fırçalama tamamen bırakılmamalı; cerrahi bölgeyi travmatize etmeyecek şekilde uygulanmalıdır. Hekimin önerdiği solüsyonlar kullanılabilir.

## 4) Şişlik İçin Soğuk Uygulama

İlk gün aralıklı soğuk kompres ödemi azaltabilir.

## 5) Kontrolleri Aksatmayın

Erken dönemde dikiş/dişeti kontrolü; sonraki dönemde osseointegrasyon takibi önemlidir.

## 6) Geçici Protez Varsa Dikkat

Geçici diş veya geçici protez, bölgeye aşırı yük bindirmeyecek şekilde planlanır.

## 7) Ağrı Yönetimi İçin Hekim Önerisine Uyun

Gereksiz antibiyotik kullanımından kaçınılır; ağrı kesici protokolü hekiminize göre değişir.

## 8) Diş Sıkma Varsa Gece Plağı

Bruksizm, implant üst yapılarına aşırı yük bindirebilir. Gece plağı önerilebilir.

## 9) Ara Yüz Temizliğini Öğrenin

İmplant çevresinde ara yüz fırçası ve ip kullanımı uzun vadede peri-implant dokuyu korur.

## 10) Düzenli Profesyonel Bakım

6 ayda bir profesyonel temizlik, implant çevresi sağlığı için iyi bir alışkanlıktır.

Küçükçekmece Dentakim’de implant sürecini adım adım planlar, bakım protokolünü yazılı olarak paylaşırız.
    `.trim(),
    sources: [
      {
        title: "Dental Implants",
        publisher: "Leeds Teaching Hospitals NHS Trust",
        url: "https://www.leedsth.nhs.uk/patients/resources/dental-implants/",
      },
      {
        title: "Dental Implants",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10903-dental-implants",
      },
    ],
  },
  {
    slug: "implant-ne-kadar-surer",
    title: "İmplant Ne Kadar Sürer? Adım Adım Süreç",
    excerpt:
      "Osseointegrasyon, geçici protez ve kalıcı restorasyon: implant tedavisinde süre tablosu ve kontrol randevuları.",
    date: "2026-03-28",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    content: `
Kısa cevap: İmplantın yerleştirilmesi kısa bir işlemdir; asıl süreyi kemikle kaynaşma belirler ve bu genellikle 2–6 ay sürer. Kalıcı diş bundan sonra yapılır. Kemik grefti veya sinüs lifting gerekiyorsa toplam süre uzar.

## Planlama ve İyileşme

İlk hafta muayene, röntgen ve dijital ölçü ile cerrahi plan hazırlanır. Uygulama günü lokal anestezi ile konforlu ilerler; çoğu hasta aynı gün rutinine dönebilir. İmplantın kemiğe oturması genellikle birkaç ay sürer; bu dönemde kontrol randevuları ile iyileşme takip edilir.

## Geçici ve Kalıcı Diş

Ön bölgede estetik ihtiyaç varsa geçici bir çözüm planlanabilir; arka bölgede fonksiyon ön plandadır. Osseointegrasyon tamamlandığında abutment ve kron/ köprü aşamasına geçilir. Malzeme seçimi (zirkonyum, metal destekli porselen) estetik ve çiğneme kuvvetine göre belirlenir.

## Komplikasyon Riskleri

Sigara kullanımı, kontrolsüz diyabet veya yetersiz ağız hijyeni iyileşmeyi olumsuz etkileyebilir. Bu nedenle takip randevularına gelmek ve önerilen bakım protokolünü uygulamak sürenin sağlıklı ilerlemesi için kritiktir.

## Dentakim Yaklaşımı

Küçükçekmece’de implant sürecini adım adım yazılı planla paylaşıyor, her kontrolde dişeti ve kapanışı değerlendiriyoruz. Sorularınız için randevu veya WhatsApp hattımızdan hızlıca ulaşabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental implants explained",
        publisher: "European Federation of Periodontology",
        url: "https://www.efp.org/for-patients/dental-implants/dental-implants-explained/",
      },
      {
        title: "Dental Implants",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10903-dental-implants",
      },
    ],
  },
  {
    slug: "dis-beyazlatma-evde-mi-klinik-mi",
    title: "Diş Beyazlatma: Evde mi, Klinikte mi Daha İyi?",
    excerpt:
      "Ofis tipi beyazlatma ve ev hekim kontrolünde tray sistemlerinin farkları, hassasiyet yönetimi ve kalıcılık.",
    date: "2026-02-15",
    updatedAt: "2026-12-24",
    readTime: "5 dk",
    content: `
Kısa cevap: Hızlı sonuç isteyenler için klinikte, kademeli açılma isteyenler için hekimin hazırladığı kişiye özel plakla evde beyazlatma uygun olabilir. İki yöntemde de önce muayene gerekir. Marketten veya internetten alınan setler plağı uymadığında diş etini tahriş edebilir.

Diş beyazlatmada iki ana yaklaşım vardır: klinikte hekim kontrolünde ofis tipi uygulama ve evde tray ile ev tipi protokol. Hangisinin sizin için uygun olduğu; diş minesinin kalınlığı, hassasiyet, mevcut dolgular ve estetik beklentiye göre belirlenir.

## Ofis Tipi Beyazlatma

Yüksek konsantrasyonlu ajanlar kısa sürede belirgin açılım sağlayabilir. Diş hekimi yanak-dudak koruyucu ve dişeti bariyeri ile yumuşak dokuları izole ederek işlemi güvenli tamamlar. Mine yüzeyinde geçici hassasiyet görülebilir; fluoride ve remineralizasyon önerileri ile yönetilir.

## Evde Tray Sistemleri

Ölçü alınarak kişiye özel plak hazırlanır ve hekimin önerdiği süre-konsantrasyon ile evde kullanılır. Daha kademeli açılım isteyenler için uygundur. Kendi başınıza kutudan tray kullanmak ise dişeti sınırına oturmayan kalıplar nedeniyle riskli olabilir.

## Beklenti Yönetimi

Doğal diş yapısı, mine renkleri ve translüsen davranış farkları nedeniyle her vaka aynı “Hollywood beyazına” gelmeyebilir. Gerçekçi hedef, sağlıklı ve doğal bir parlaklık kazanmaktır.

## Özet ve Randevu

Küçükçekmece Dentakim’de önce kontrol yapıyor, çatlak/abrazyon ve dolgu sınırlarını değerlendiriyoruz. Ardından size özel kombine veya tekli protokoller öneriyoruz.
    `.trim(),
    sources: [
      {
        title: "Teeth whitening",
        publisher: "NHS",
        url: "https://www.nhs.uk/tests-and-treatments/teeth-whitening/",
      },
      {
        title: "Whitening",
        publisher: "American Dental Association",
        url: "https://www.ada.org/resources/ada-library/oral-health-topics/whitening",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Yüksek niyetli arama hedefli yazılar (19.08.2026)
  // Her yazıda WhatsApp ve telefon yönlendirmesi bulunur.
  // ─────────────────────────────────────────────────────────────
  {
    slug: "dis-agrisi-nasil-gecer",
    title: "Diş Ağrısı Nasıl Geçer? Gece Başlayan Ağrıda Ne Yapmalı?",
    excerpt:
      "Diş ağrısını geçici olarak azaltan yöntemler, kesinlikle yapılmaması gerekenler ve hangi ağrının acil müdahale istediği. Küçükçekmece Dentakim rehberi.",
    date: "2026-08-04",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    category: "Acil Diş Tedavisi",
    serviceSlug: "kanal-tedavisi",
    whatsappMessage:
      "Merhaba, diş ağrım var. En kısa sürede randevu alabilir miyim?",
    content: `
Kısa cevap: Diş ağrısını geçici olarak hafifletmek için yanağa dışarıdan soğuk uygulayabilir, ağzınızı ılık tuzlu suyla çalkalayabilir ve size uygun bir ağrı kesiciyi prospektüsüne göre kullanabilirsiniz. Bunlar nedeni tedavi etmez; ağrı iki günden uzun sürüyorsa diş hekimine gidin. Şişlik, ateş veya yutma güçlüğü varsa hiç beklemeyin.

## Diş ağrısının en sık nedenleri

- Derin çürük: Çürük mine ve dentini geçip pulpaya yaklaştığında sıcak-soğuk hassasiyeti ve zonklayan ağrı başlar.
- Pulpa iltihabı (pulpitis): Ağrı kendiliğinden gelir, gece artar ve ağrı kesiciye giderek daha az yanıt verir.
- Apse: Dişin kökünde iltihap birikir; yüzde şişlik, ateş ve dişe dokunulduğunda keskin ağrı görülür.
- Dişeti iltihabı: Kanama, hassasiyet ve baskı hissi ön plandadır.
- Kırık veya çatlak diş: Isırma anında bıçak gibi saplanan, bırakınca geçen ağrı tipiktir.
- Gömülü yirmilik diş: Çevresindeki dişetinde tekrarlayan iltihap ve çene açmada zorluk yapar.

## Ağrıyı geçici olarak azaltan yöntemler

> Bunlar tedavi değildir; hekime ulaşana kadar geçen süreyi rahatlatmak içindir.

- Başınızı yüksekte tutun. Yatarken ekstra bir yastık kullanmak bölgedeki basıncı azaltır.
- Yanağınıza dışarıdan soğuk kompres uygulayın; 15 dakika uygulayıp 15 dakika ara verin.
- Ilık tuzlu su ile nazikçe çalkalayın. Bir bardak ılık suya yarım çay kaşığı tuz yeterlidir.
- Ağrıyan tarafla çiğnemekten kaçının, çok sıcak ve çok soğuk gıdalardan uzak durun.
- Daha önce kullandığınız ve alerjiniz olmayan bir ağrı kesiciyi, kutusundaki doza uyarak alabilirsiniz.

## Kesinlikle yapmayın

- Aspirini diş üzerine koymayın. Doğrudan temas dişetinde kimyasal yanık oluşturur.
- Ağrıyan bölgeye sıcak uygulama yapmayın; iltihap varsa sıcak yayılmayı hızlandırır.
- Kendi kararınızla antibiyotik başlamayın. Antibiyotik ağrının nedenini ortadan kaldırmaz, yalnızca tabloyu maskeler ve gereksiz kullanım direnç oluşturur.
- Ağrıyan dişi kürdan, iğne veya sert cisimle karıştırmayın.
- Alkol, karanfil yağı gibi yöntemleri dişeti üzerine uzun süre uygulamayın.

## Bu belirtilerde bekleyemezsiniz

Aşağıdaki durumlar acil değerlendirme gerektirir:

- Yüzde, göz altında veya boyunda yayılan şişlik
- Ateş ile birlikte seyreden diş ağrısı
- Yutkunmakta veya ağzı açmakta zorluk
- Ağrı kesiciye hiç yanıt vermeyen, uykudan uyandıran ağrı
- Darbe sonrası kırılan veya yerinden oynayan diş
- Durmayan kanama

> Bu tablolar enfeksiyonun yayıldığını gösterebilir; erken müdahale hem dişi kurtarma şansını artırır hem de daha ciddi komplikasyonların önüne geçer.

## Klinikte ne yapılır?

Muayenede önce ağrının kaynağı belirlenir: çürük derinliği, pulpa canlılığı, kapanış ilişkisi ve dişeti durumu değerlendirilir; gerekirse röntgen alınır. Kaynağa göre plan değişir. Yüzeysel çürükte dolgu yeterli olurken, pulpaya ulaşmış iltihapta kanal tedavisi gündeme gelir. Apse varsa önce drenaj ve ağrı kontrolü sağlanır, ardından kalıcı tedavi planlanır.

Amacımız çekim değil, mümkün olduğunca dişi korumaktır. Erken gelen hastalarda tedavi çoğu zaman tek seansta çözülür; ertelenen vakalarda ise seans sayısı ve maliyet artar.

## Küçükçekmece'de ağrılı hasta randevusu

Kliniğimiz Fevzi Çakmak Mahallesi Sultan Murat Caddesi üzerindedir; Halkalı, Atakent, Sefaköy ve Cennet Mahallesi'nden kısa sürede ulaşabilirsiniz. Ağrılı hastalara günlük programda öncelik açmaya çalışıyoruz.

Ağrınız varsa beklemeyin: WhatsApp'tan yazarak veya doğrudan arayarak durumu anlatın, aynı gün için uygun saat bakalım.
    `.trim(),
    sources: [
      {
        title: "Toothache",
        publisher: "NHS",
        url: "https://www.nhs.uk/symptoms/toothache/",
      },
      {
        title: "Dental abscess",
        publisher: "NHS",
        url: "https://www.nhs.uk/conditions/dental-abscess/",
      },
    ],
    faqs: [
      {
        question: "Diş ağrısı kendiliğinden geçer mi?",
        answer:
          "Ağrı bir süre azalabilir ancak bu iyileştiği anlamına gelmez. Pulpa dokusu tamamen öldüğünde ağrı kesilir, buna karşılık iltihap kök ucunda sessizce ilerler. Ağrının geçmesi tedaviye gerek kalmadığı anlamına gelmez.",
      },
      {
        question: "Diş ağrısında hangi ağrı kesici kullanılmalı?",
        answer:
          "Daha önce kullandığınız ve alerjiniz olmayan bir ağrı kesiciyi kutusundaki doza uyarak alabilirsiniz. Kan sulandırıcı kullanıyorsanız, mide rahatsızlığınız veya kronik hastalığınız varsa önce hekiminize danışın. Ağrı kesici çözüm değil, hekime ulaşana kadar geçici bir köprüdür.",
      },
      {
        question: "Gece başlayan diş ağrısı için sabahı bekleyebilir miyim?",
        answer:
          "Şişlik, ateş, yutkunma güçlüğü yoksa ve ağrı kontrol altına alınabiliyorsa sabahı bekleyebilirsiniz. Bu belirtilerden biri varsa beklemeden acil servise veya nöbetçi diş hekimine başvurun.",
      },
      {
        question: "Ağrılı dişe hemen kanal tedavisi mi yapılır?",
        answer:
          "Her ağrıda kanal tedavisi gerekmez. Yüzeysel çürükte dolgu, dişeti kaynaklı ağrıda temizlik ve bakım yeterli olabilir. Kanal tedavisi, iltihabın pulpaya ulaştığı vakalarda gündeme gelir; karar muayene ve röntgen sonrası verilir.",
      },
    ],
  },
  {
    slug: "acil-dis-hekimi-kucukcekmece",
    title: "Küçükçekmece'de Acil Diş Hekimi: Hangi Durum Acildir?",
    excerpt:
      "Kırılan diş, düşen dolgu, apse ve travma: hangi durum bekleyebilir, hangisi aynı gün müdahale ister? Küçükçekmece ve çevresi için acil diş rehberi.",
    date: "2026-08-11",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Acil Diş Tedavisi",
    whatsappMessage:
      "Merhaba, acil bir diş sorunum var. Bugün için randevu alabilir miyim?",
    content: `
Kısa cevap: Yerinden çıkan kalıcı diş, durmayan kanama, yüzde şişlik ve ağrı kesiciye yanıt vermeyen şiddetli ağrı aynı gün müdahale gerektirir. Nefes alma veya yutma güçlüğü varsa diş kliniğine değil, 112 veya hastane acil servisine başvurun. Düşen dolgu veya küçük kırık genellikle birkaç gün bekleyebilir.

## Aynı gün müdahale gerektiren durumlar

- Yüzde veya boyunda yayılan şişlik: Enfeksiyonun doku aralıklarına ilerlediğini gösterir. Ateş ve yutkunma güçlüğü eklendiyse acil servise başvurulmalıdır.
- Yerinden çıkan daimi diş: Zaman en kritik faktördür. Dişi taç kısmından tutun, kökünü ovalamayın, süt veya serum fizyolojik içinde saklayın ve otuz dakika içinde kliniğe ulaşın.
- Durmayan kanama: Çekim sonrası veya travma sonrası gazlı bez ile yirmi dakika baskıya rağmen duran kanama yoksa değerlendirme gerekir.
- Ağrı kesiciye yanıt vermeyen, uykudan uyandıran ağrı.
- Çene travması, açma-kapamada kilitlenme.

## Birkaç gün bekleyebilen ama ertelenmemesi gerekenler

- Düşen dolgu veya kaplama: Diş hassaslaşır ama acil değildir. Bölgeyi temiz tutun, sert gıdadan kaçının.
- Kırılan diş köşesi: Ağrı yoksa birkaç gün beklenebilir; keskin kenar dili rahatsız ediyorsa daha erken bakılmalıdır.
- Hafif dişeti kanaması ve hassasiyet.
- Ortodontik telin batması: Mumla geçici olarak kapatılabilir.

## Travmada ilk 30 dakika

Özellikle çocuklarda düşme sonrası diş yaralanmaları sık görülür. Daimi diş tamamen yerinden çıktıysa:

- Dişi kron kısmından tutun, köke asla dokunmayın.
- Kirliyse serum fizyolojik veya süt ile yalnızca birkaç saniye durulayın; fırçalamayın.
- Mümkünse dişi yerine geri yerleştirip hastanın gazlı bez ısırmasını sağlayın.
- Yerleştiremiyorsanız süt, serum fizyolojik veya hastanın kendi tükürüğü içinde saklayın. Musluk suyunda bekletmeyin.
- Vakit kaybetmeden kliniğe ulaşın. İlk otuz dakikada müdahale edilen dişlerde tutunma şansı belirgin biçimde yüksektir.

> Süt dişi yerinden çıktıysa geri yerleştirilmez; altındaki daimi diş germine zarar verebilir. Yine de değerlendirme için hekime başvurulmalıdır.

## Apse belirtileri

Dişetinde sivilceye benzeyen kabarcık, kötü tat, dişin uzamış gibi hissedilmesi ve ısırınca keskin ağrı apse işaretidir. Antibiyotik tek başına apseyi çözmez; iltihabın kaynağı temizlenmeden tablo tekrarlar. Klinikte önce drenaj ve ağrı kontrolü sağlanır, ardından kanal tedavisi veya gerekiyorsa çekim planlanır.

## Küçükçekmece ve çevresinden ulaşım

Kliniğimiz Fevzi Çakmak Mahallesi, Sultan Murat Caddesi No:86 A adresindedir. Halkalı, Atakent, Sefaköy, Cennet Mahallesi ve İnönü Mahallesi'nden kısa sürede; Avcılar, Bağcılar ve Esenyurt'tan E-5 ve metrobüs bağlantılarıyla ulaşabilirsiniz.

Hafta içi 09:00-19:00, cumartesi 09:00-17:00 arasında hizmet veriyoruz. Acil durumunuzu WhatsApp'tan kısaca yazarsanız, kliniğe gelmeden önce ne yapmanız gerektiğini de söyleyebiliriz.
    `.trim(),
    sources: [
      {
        title: "Dental abscess",
        publisher: "NHS",
        url: "https://www.nhs.uk/conditions/dental-abscess/",
      },
      {
        title: "Chipped, broken or cracked tooth",
        publisher: "NHS",
        url: "https://www.nhs.uk/conditions/chipped-broken-or-cracked-tooth/",
      },
    ],
    faqs: [
      {
        question: "Yerinden çıkan dişimi nasıl saklamalıyım?",
        answer:
          "Süt, serum fizyolojik veya hastanın kendi tükürüğü içinde saklayın. Musluk suyunda bekletmeyin, kökünü ovalamayın ve kuru bırakmayın. En geç otuz dakika içinde kliniğe ulaşmaya çalışın.",
      },
      {
        question: "Apse için antibiyotik yeterli mi?",
        answer:
          "Hayır. Antibiyotik yayılmayı sınırlayabilir ancak iltihabın kaynağı temizlenmediği sürece tablo tekrarlar. Kalıcı çözüm için kanal tedavisi veya gerekiyorsa çekim yapılmalıdır.",
      },
      {
        question: "Düşen dolgu acil midir?",
        answer:
          "Genellikle acil değildir. Ancak diş hassaslaşacağı ve boşluk kolayca çürüyeceği için birkaç gün içinde randevu alınması önerilir. O döneme kadar bölgeyi temiz tutun ve sert gıdalardan kaçının.",
      },
    ],
  },
  {
    slug: "implant-yaptirmak-istiyorum-nereden-baslamali",
    title: "İmplant Yaptırmak İstiyorum: Nereden Başlamalıyım?",
    excerpt:
      "İlk muayeneden kalıcı dişe kadar implant sürecinin tamamı: hangi tetkikler yapılır, kimler uygundur, süre ve maliyeti ne belirler? Küçükçekmece Dentakim.",
    date: "2026-08-18",
    updatedAt: "2026-12-24",
    readTime: "8 dk",
    category: "İmplant",
    authorSlug: "dr-musa-burak-sakar",
    serviceSlug: "implant-tedavisi",
    whatsappMessage:
      "Merhaba, implant tedavisi hakkında bilgi almak ve muayene randevusu oluşturmak istiyorum.",
    content: `
Kısa cevap: İlk adım muayene ve röntgendir. Ardından kemik durumunuz değerlendirilir, gerekirse tomografi istenir ve implant sayısı, süre ile maliyeti gösteren yazılı bir plan hazırlanır. Karar vermeden önce sağlık geçmişinizi ve kullandığınız ilaçları hekiminizle paylaşın.

## Adım 1: İlk muayene

Süreç muayene ile başlar. Ağız içi incelemede eksik diş bölgesindeki dişeti kalınlığı, komşu dişlerin durumu ve kapanış ilişkisi değerlendirilir. Bu aşamada henüz hiçbir işlem yapılmaz; amaç mevcut tabloyu görmektir. Dentakim'de tedavi planlaması muayene sonrasında yapılır.

## Adım 2: Görüntüleme

Panoramik röntgen ve gerektiğinde bir görüntüleme merkezinde üç boyutlu tomografi istenir. Tomografi implant planlamasının en kritik verisidir: kemiğin genişliği, yüksekliği, yoğunluğu ve alt çene siniri ile sinüs tabanına uzaklık milimetrik olarak ölçülür. Bu ölçüm olmadan verilen implant kararı tahmine dayanır.

## Adım 3: Planlama ve yazılı teklif

Görüntüler üzerinde implantın hangi açı ve derinlikte yerleştirileceği dijital olarak planlanır. Kemik hacmi yetersizse greft veya sinüs yükseltme ihtiyacı bu aşamada belirlenir. Ardından size kalem kalem yazılı bir plan sunulur: kaç implant, hangi marka, üst yapı türü, tahmini süre ve toplam maliyet.

## Adım 4: Cerrahi uygulama

İmplant yerleştirme lokal anestezi altında yapılır ve tek implant için ortalama 30-45 dakika sürer. Hasta işlem sırasında ağrı duymaz; genellikle basınç hissi tarif edilir. Kliniğimizde cerrahi fazı ağız-diş-çene cerrahımız yürütür.

## Adım 5: İyileşme

İmplantın kemikle kaynaşması (osseointegrasyon) genellikle 2–6 ay sürer; alt çenede çoğunlukla üst çeneye göre daha kısadır. Bu dönemde estetik kaygı varsa geçici protez uygulanır, böylece sosyal hayatınız etkilenmez.

## Adım 6: Protez aşaması

Kaynaşma tamamlandığında ölçü alınır ve kalıcı kaplama hazırlanır. Renk ve form komşu dişlerle uyumlu seçilir. Bu fazı protez ve estetik diş hekimliği alanında çalışan hekimimiz yürütür; cerrahi ve protez aşamalarının aynı klinikte planlanması toplam randevu sayısını azaltır.

## Kimler implant yaptırabilir?

Çene kemiği gelişimini tamamlamış, genel sağlığı uygun her yetişkin adaydır. Bazı durumlar önce düzenlenmelidir:

- Kontrolsüz şeker hastalığı: Kan şekeri regülasyonu sağlanmalıdır.
- Tedavi edilmemiş dişeti hastalığı: Önce periodontal tedavi yapılır.
- Ağır sigara kullanımı: İyileşmeyi olumsuz etkiler, en azından iyileşme döneminde bırakılması önerilir.
- Yetersiz kemik hacmi: Greftleme veya sinüs yükseltme ile uygun zemin oluşturulabilir.

> "Kemiğim yok, bende olmaz" yorumu çoğu vakada doğru değildir; karar ancak tomografi sonrası verilebilir.

## Süre ve maliyeti ne belirler?

Toplam süre kemik durumuna, ek cerrahi ihtiyacına ve üst yapı planına göre değişir; basit vakalarda 3-4 ay, greft gerektiren vakalarda 6-9 ay olabilir. Maliyeti ise implant sayısı, kullanılan sistemin kalite sınıfı, greft ihtiyacı ve üst yapı türü belirler. Bu nedenle muayene yapılmadan verilen net rakam gerçekçi değildir.

## İlk adımı atmak

Eksik dişiniz için implantın uygun olup olmadığını öğrenmenin tek yolu muayenedir ve bu sizi hiçbir şeye mecbur bırakmaz. WhatsApp'tan yazın ya da arayın; uygun bir gün belirleyip görüntülemeyi tamamlayalım, ardından yazılı planınızı elinize verelim.
    `.trim(),
    sources: [
      {
        title: "Dental Implants",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10903-dental-implants",
      },
      {
        title: "Dental implants explained",
        publisher: "European Federation of Periodontology",
        url: "https://www.efp.org/for-patients/dental-implants/dental-implants-explained/",
      },
    ],
    faqs: [
      {
        question: "İmplant tedavisi ağrılı mıdır?",
        answer:
          "Uygulama lokal anestezi altında yapıldığı için işlem sırasında ağrı hissedilmez. Sonrasında ilk iki gün hafif şişlik ve hassasiyet olabilir; reçete edilen ağrı kesici ve soğuk uygulama ile rahatlıkla kontrol altına alınır. Çoğu hasta ertesi gün günlük yaşamına döner.",
      },
      {
        question: "İmplant kaç yıl kullanılır?",
        answer:
          "Düzenli bakım ve altı aylık kontrollerle implantın kemikteki kısmı çok uzun yıllar kullanılabilir. Üzerindeki kaplama kullanıma bağlı olarak 10-15 yılda yenilenebilir. Ömrü kısaltan en önemli faktör implant çevresindeki dişeti iltihabıdır.",
      },
      {
        question: "Tek seansta bitirilebilir mi?",
        answer:
          "Uygun vakalarda implant yerleştirildiği gün geçici diş uygulanabilir, ancak kalıcı üst yapı için kemikle kaynaşmanın tamamlanması beklenir. Tamamen tek seansta biten bir implant tedavisi gerçekçi bir beklenti değildir.",
      },
      {
        question: "İmplant öncesi hangi tetkikler gerekir?",
        answer:
          "Ağız içi muayene, panoramik röntgen; gerekirse görüntüleme merkezinde çekilen üç boyutlu tomografi. Sistemik hastalık veya düzenli ilaç kullanımı varsa güncel kan tahlili ve hekim raporu istenebilir.",
      },
    ],
  },
  {
    slug: "kanal-tedavisi-nedir",
    title: "Kanal Tedavisi Nedir, Ağrılı mıdır? Adım Adım Süreç",
    excerpt:
      "Kanal tedavisi hangi durumlarda gerekir, kaç seans sürer, ağrılı mıdır ve sonrasında dişin ömrü ne kadardır? Küçükçekmece Dentakim rehberi.",
    date: "2026-07-28",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    category: "Kanal Tedavisi",
    serviceSlug: "kanal-tedavisi",
    whatsappMessage:
      "Merhaba, kanal tedavisi hakkında bilgi almak ve randevu oluşturmak istiyorum.",
    content: `
Kısa cevap: Kanal tedavisi, dişin içindeki iltihaplı veya enfekte dokunun temizlenip kanalların doldurulmasıdır; amaç dişi çekmeden korumaktır. Lokal anestezi altında yapılır ve çoğu hastada dolgu yaptırmaya benzer bir rahatsızlık hissedilir. Sonrasında birkaç gün hassasiyet olabilir.

## Kanal tedavisi nedir?

Dişin ortasında, kökün içine uzanan kanallarda pulpa adı verilen canlı doku bulunur; damar ve sinir içerir. Derin çürük, kırık veya tekrarlayan işlemler nedeniyle bu doku iltihaplandığında ya da öldüğünde ağrı ve enfeksiyon başlar. Kanal tedavisi, bu dokunun kanal sisteminden temizlenmesi, kanalların şekillendirilip dezenfekte edilmesi ve dolgu maddesiyle sızdırmaz biçimde kapatılması işlemidir.

Amaç dişi çekmek yerine ağızda tutmaktır. Doğal dişin korunması, protetik alternatiflere göre öncelikli hedeftir.

## Hangi durumlarda gerekir?

- Kendiliğinden başlayan, gece artan zonklayıcı ağrı
- Sıcak-soğuk hassasiyetinin uyaran ortadan kalktıktan sonra da uzun süre devam etmesi
- Dişte renk değişimi (koyulaşma)
- Dişetinde apse kabarcığı, ısırınca keskin ağrı
- Röntgende kök ucunda iltihap görüntüsü
- İleri derecede madde kaybı veya kırık nedeniyle pulpanın açığa çıkması

## Adım adım süreç

1. Muayene ve röntgen ile tanı konur, kanal sayısı ve kök anatomisi değerlendirilir.
2. Lokal anestezi uygulanır. Bu aşamadan sonra hasta ağrı hissetmez.
3. Diş, tükürükten izole edilir. İzolasyon tedavinin başarısını doğrudan etkiler.
4. Çürük temizlenir ve pulpa odasına ulaşılır.
5. Kanallar eğelerle şekillendirilir, dezenfektan solüsyonlarla yıkanır.
6. Kanallar dolgu maddesiyle doldurulur ve üst kısım kapatılır.
7. Kalıcı restorasyon uygulanır; arka dişlerde çoğu zaman kron veya overlay önerilir.

## Kaç seans sürer?

Basit vakalarda tek seansta tamamlanabilir. İltihap fazlaysa, apse varsa veya kanal anatomisi karmaşıksa iki-üç seans gerekebilir. Seans süresi ortalama 45-60 dakikadır.

## Ağrılı mıdır?

İşlemin kendisi lokal anestezi altında ağrısızdır. Asıl ağrı, tedavi öncesindeki iltihaptan kaynaklanır ve tedavi bu ağrıyı ortadan kaldırır. İşlemden sonra ilk birkaç gün ısırırken hafif hassasiyet olabilir; bu normaldir ve giderek azalır.

> Şu belirtilerde hekiminize dönmelisiniz: giderek artan ve gece uyandıran ağrı, yüzde şişlik, dişin uzamış gibi hissedilmesi, ateş.

## Kanal tedavisi görmüş diş ne kadar dayanır?

Doğru yapılmış ve uygun şekilde restore edilmiş bir diş ömür boyu kullanılabilir. Başarıyı düşüren en yaygın neden, kanal tedavisi sonrası dişin kron ile korunmaması ve zamanla kırılmasıdır. Bu yüzden özellikle arka dişlerde koruyucu restorasyon ihmal edilmemelidir.

## Randevu

Ağrınız varsa veya "kanal tedavisi gerekiyor" dendiyse ikinci bir görüş almak sizin hakkınızdır. Muayene muayene için WhatsApp'tan yazabilir ya da doğrudan arayabilirsiniz; röntgen sonrası size hangi seçeneklerin bulunduğunu yazılı olarak paylaşıyoruz.
    `.trim(),
    sources: [
      {
        title: "Root canal treatment",
        publisher: "NHS 111 Wales",
        url: "https://111.wales.nhs.uk/Rootcanaltreatment/",
      },
      {
        title: "Root Canal",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/21759-root-canal",
      },
    ],
    faqs: [
      {
        question: "Kanal tedavisi kaç seans sürer?",
        answer:
          "Basit vakalarda tek seans yeterlidir. İltihap fazlaysa veya kanal anatomisi karmaşıksa iki-üç seans gerekebilir. Her seans ortalama 45-60 dakika sürer.",
      },
      {
        question: "Kanal tedavisi sırasında ağrı duyar mıyım?",
        answer:
          "Hayır. İşlem lokal anestezi altında yapılır. Tedaviden önceki ağrı iltihaptan kaynaklanır ve tedavi bu ağrıyı ortadan kaldırır.",
      },
      {
        question: "Kanal tedavisi yerine çekim yaptırsam olmaz mı?",
        answer:
          "Doğal dişin korunması her zaman önceliklidir. Çekilen dişin yerine implant veya köprü gerekir; bu hem daha maliyetli hem daha uzun bir süreçtir. Diş kurtarılabiliyorsa kanal tedavisi tercih edilir.",
      },
      {
        question: "Kanal tedavisinden sonra kaplama şart mı?",
        answer:
          "Özellikle arka dişlerde büyük ölçüde önerilir. Kanal tedavisi görmüş diş kırılganlaşır; kron veya overlay ile korunmadığında yıllar içinde kırılma riski belirgin biçimde artar.",
      },
    ],
  },
  {
    slug: "dis-beyazlatma-nasil-yapilir",
    title: "Diş Beyazlatma Nasıl Yapılır? Kaç Seans Sürer, Zarar Verir mi?",
    excerpt:
      "Ofis tipi beyazlatmanın seans sayısı, kalıcılığı, hassasiyet riski ve marketten alınan ürünlerin gerçek etkisi. Küçükçekmece Dentakim.",
    date: "2026-08-01",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Diş Beyazlatma",
    authorSlug: "dr-berna-kalkan-yardim",
    serviceSlug: "dis-beyazlatma",
    whatsappMessage:
      "Merhaba, diş beyazlatma hakkında bilgi almak ve randevu oluşturmak istiyorum.",
    content: `
Kısa cevap: Diş beyazlatma, renk açıcı jelin klinikte veya kişiye özel plakla evde uygulanmasıyla yapılır. Hekim kontrolünde genellikle güvenlidir; en sık yan etkisi geçici hassasiyet ve diş eti tahrişidir. Sonuç kalıcı değildir ve dolgu, kaplama gibi restorasyonların rengi açılmaz.

## Dişler neden sararır?

- Yaşla birlikte mine incelir, altındaki sarımsı dentin daha görünür hale gelir.
- Çay, kahve, kola, kırmızı şarap ve sigara yüzeyde renklenme bırakır.
- Bazı antibiyotikler ve aşırı flor alımı diş yapısında iç renklenme oluşturur.
- Kanal tedavisi görmüş dişler zamanla tek başına koyulaşabilir.

Bu nedenlerin hangisinin baskın olduğu, beyazlatmanın işe yarayıp yaramayacağını belirler. Yüzey renklenmesi kolay açılırken, iç yapıdan gelen renklenmede sonuç sınırlı olabilir ve kaplama gündeme gelebilir.

## Klinikte (ofis tipi) beyazlatma

Hekim kontrolünde, yüksek konsantrasyonlu jel ile uygulanır. Dişeti koruyucu bariyerle kapatıldığı için yumuşak dokular korunur. Ortalama 45-60 dakika sürer ve genellikle tek seansta 2-4 ton açılma sağlanır. Başlangıç rengi koyu olan hastalarda ikinci seans önerilebilir.

En büyük avantajı hız ve öngörülebilirliktir; özel bir gün öncesinde öngörülebilirliği yüksek bir yöntemdir.

## Evde (hekim kontrollü) beyazlatma

Ağzınıza özel hazırlanan şeffaf plaklara düşük konsantrasyonlu jel uygulanır ve günde birkaç saat, 10-14 gün taşınır. Daha kademeli sonuç verir ve hassasiyeti olan hastalar için daha konforludur. Ofis tipi beyazlatmadan sonra sonucu korumak için de kullanılır.

## Marketten alınan ürünler işe yarar mı?

Beyazlatıcı macun ve bantlar yalnızca yüzeydeki lekeleri azaltır; dokunun kendi rengini değiştirmez. Kutudan çıkan hazır plaklar dişeti sınırına oturmadığı için jel taşabilir ve dişetinde yanık oluşturabilir. > Karbonat, limon ve kömür gibi ev yöntemleri mineyi aşındırır; bu hasar geri dönüşsüzdür.

## Zarar verir mi?

Hekim kontrolünde, doğru konsantrasyonda ve süreyle yapılan beyazlatma mineye kalıcı zarar vermez. İşlem sonrası birkaç gün süren geçici hassasiyet görülebilir; florür uygulaması ve hassasiyet giderici macunlarla yönetilir.

Şu durumlarda önce başka bir tedavi gerekir: tedavi edilmemiş çürük, dişeti iltihabı, kırık veya çatlak diş, ileri düzey mine aşınması.

## Kalıcılık ve koruma

Beslenme alışkanlıklarına göre ortalama 1-3 yıl. İşlemden sonraki ilk 48 saat en kritik dönemdir; bu sürede çay, kahve, kola ve kırmızı şaraptan uzak durmak sonucu belirgin biçimde uzatır. Yılda bir kez yapılan kısa tazeleme seansıyla beyazlık uzun yıllar korunabilir.

## Önemli bir not

> Kaplama, dolgu ve laminalar beyazlamaz. Ön dişlerinizde dolgu varsa beyazlatma sonrası renk uyumsuzluğu oluşabilir; bu ayrıntı muayenede önceden konuşulmalıdır.

## Randevu

Beyazlatmanın sizin diş yapınıza uygun olup olmadığını muayenede netleştirebiliriz. WhatsApp'tan yazın veya arayın; mevcut renginizi ölçüp gerçekçi bir sonuç beklentisi oluşturalım.
    `.trim(),
    sources: [
      {
        title: "Teeth whitening",
        publisher: "NHS",
        url: "https://www.nhs.uk/tests-and-treatments/teeth-whitening/",
      },
      {
        title: "Whitening",
        publisher: "American Dental Association",
        url: "https://www.ada.org/resources/ada-library/oral-health-topics/whitening",
      },
    ],
    faqs: [
      {
        question: "Diş beyazlatma kaç seans sürer?",
        answer:
          "Ofis tipi beyazlatma çoğu hastada tek seansta tamamlanır ve 45-60 dakika sürer. Başlangıç rengi çok koyu olan vakalarda ikinci bir seans önerilebilir.",
      },
      {
        question: "Beyazlatma dişe zarar verir mi?",
        answer:
          "Hekim kontrolünde doğru konsantrasyon ve süreyle yapıldığında mineye kalıcı zarar vermez. Birkaç gün süren geçici hassasiyet görülebilir ve florür uygulamasıyla yönetilir.",
      },
      {
        question: "Etkisi ne kadar sürer?",
        answer:
          "Beslenme alışkanlıklarına göre ortalama 1-3 yıl. Çay, kahve ve sigara süreyi kısaltır. Yılda bir tazeleme seansı ile beyazlık uzun süre korunabilir.",
      },
      {
        question: "Kaplamalarım da beyazlar mı?",
        answer:
          "Hayır. Kaplama, dolgu ve laminalar beyazlatma jelinden etkilenmez. Ön bölgede dolgunuz varsa beyazlatma sonrası renk uyumu için yenilenmeleri gerekebilir.",
      },
    ],
  },

  {
    slug: "implant-markalari-arasindaki-fark",
    title: "İmplant Markaları Arasındaki Fark Nedir? Nasıl Seçilir?",
    excerpt:
      "Titanyum mu zirkonyum mu, Alman mı Amerikan mı? İmplant sistemi seçiminde gerçekten belirleyici olan kriterler ve markanın neden tek başına yeterli olmadığı.",
    date: "2026-08-20",
    updatedAt: "2026-12-24",
    readTime: "8 dk",
    category: "İmplant",
    authorSlug: "dr-musa-burak-sakar",
    serviceSlug: "implant-tedavisi",
    whatsappMessage:
      "Merhaba, implant sistemleri ve bana uygun seçenek hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: İmplant sistemleri yüzey yapısı, bağlantı tipi, ölçü seçenekleri ve yedek parça erişimi bakımından ayrılır. Herkes için tek bir doğru marka yoktur; kemik durumunuza uygunluk ve yıllar sonra parça bulunabilmesi önemlidir. Kullanılan sistemin adını ve seri numarasını mutlaka isteyin.

## İmplant neyden yapılır?

Piyasadaki sistemler malzeme olarak iki gruba ayrılır:

- **Titanyum implantlar:** Kullanımda en yaygın grup. Titanyum, kemik dokusuyla doğrudan kaynaşabilen (osseointegrasyon) ender malzemelerden biridir. Grade 4 saf titanyum ve titanyum-alüminyum alaşımları en sık kullanılan formlardır.
- **Zirkonyum implantlar:** Metal içermez. Titanyuma karşı hassasiyet bildiren veya dişeti çekilmesi durumunda gri yansıma istemeyen hastalar için alternatif oluşturur. Beyaz renklidir.

Malzeme farkı estetik ve biyolojik uyum açısından anlam taşır; "biri diğerinden üstündür" şeklinde genel bir sıralama yapılamaz. Karar, hastanın klinik tablosuna göre verilir.

## Seçimde gerçekten belirleyici olan beş kriter

1. Yüzey işlemi: İmplantın kemikle kaynaşma hızını doğrudan etkiler. Kumlanmış ve asitlenmiş yüzeyler, pürüzsüz yüzeylere göre daha geniş temas alanı sağlar.
2. Bağlantı tipi: İmplant ile üst yapı arasındaki birleşim (konik, iç altıgen, morse taper gibi) uzun vadede vida gevşemesi ve dişeti sağlığı açısından fark yaratır.
3. Platform çeşitliliği: Farklı çap ve boy seçeneği olan sistemler, dar kemikli bölgelerde daha esnek planlama imkânı verir.
4. Yedek parça sürekliliği: En kritik ve en çok atlanan başlık. Aşağıda ayrıca ele alıyoruz.
5. Belgelendirme: CE işareti ve ürünün Türkiye'de ÜTS (Ürün Takip Sistemi) kaydının bulunması, izlenebilirlik açısından gereklidir.

## En önemli soru: 10 yıl sonra parça bulunacak mı?

İmplant tedavisi bittiğinde iş bitmez. Yıllar içinde üst yapıdaki vida gevşeyebilir, kaplama yenilenebilir, abutman değişmesi gerekebilir. Bunun için o sistemin protetik parçalarının hâlâ tedarik edilebiliyor olması gerekir.

Piyasadan çekilen veya Türkiye'de temsilciliği kalmayan bir sistemde, on yıl sonra basit bir vida değişimi için implantın tamamen çıkarılması gerekebilir. Bu yüzden muayenede hangi sistemin kullanılacağını ve o sistemin parça tedarikinin nasıl sağlandığını sormanız hakkınızdır.

## Fiyat farkı nereden geliyor?

Sistemler arasındaki fiyat farkı genellikle şu kalemlerden oluşur: üretim standardı ve belgelendirme maliyeti, yüzey işleme teknolojisi, protetik parça çeşitliliği, üreticinin ürün için sağladığı teminat kapsamı ve ithalat maliyetleri.

Buna karşılık toplam tedavi ücretini belirleyen tek şey implantın kendisi değildir. Kaç implant yerleştirileceği, greft veya sinüs yükseltme gerekip gerekmediği, üst yapının türü (zirkonyum, porselen, monolitik) ve seans sayısı toplamı doğrudan etkiler. Bu nedenle yalnızca marka üzerinden yapılan fiyat karşılaştırması yanıltıcı olur.

## "Ucuz implant" neden risklidir?

Düşük maliyetli sistemlerde en sık karşılaşılan sorunlar; belgelendirmesi izlenemeyen ürünler, sınırlı protetik parça seçeneği ve tedarikçinin piyasadan çekilmesi durumunda parça bulunamamasıdır. > Yerleştirme anındaki tasarruf, yıllar sonra tedavinin baştan yapılması anlamına gelebilir.

Bunun tersi de doğru değildir: en pahalı sistem her hasta için en uygun sistem demek değildir. Doğru sistem, sizin kemik yapınıza ve protetik planınıza uyan sistemdir.

## Hastanın sorması gereken sorular

- Hangi sistem kullanılacak, üretici ülkesi ve belgeleri nedir?
- Bu sistemin Türkiye'de tedarikçisi kim, parça temini nasıl sağlanıyor?
- Bana yerleştirilen implantın barkod ve seri numarası dosyama işlenecek mi?
- Üst yapı hangi malzemeden yapılacak?
- Kontrol randevuları hangi aralıklarla planlanıyor?

Bu soruların yazılı olarak cevaplanması, yıllar sonra başka bir hekime gitmeniz gerekse bile tedavinin devamını mümkün kılar.

## Dentakim'de yaklaşım

Dentakim’de Medigma, Nucleoss, Bilim İmplant ve Osstem sistemleri uygulanmaktadır. Kliniğimizde kullanılan sistemin bilgisi, barkodu ve seri numarası hasta dosyasına işlenir; talep ettiğinizde size de verilir. Sistem seçimi tomografi sonrası kemik hacminiz ve protetik planınız değerlendirilerek yapılır, kararı birlikte veririz.

İmplant tedavisi düşünüyorsanız ve hangi sistemin size uygun olduğunu öğrenmek istiyorsanız WhatsApp'tan yazabilir veya doğrudan arayabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental implants explained",
        publisher: "European Federation of Periodontology",
        url: "https://www.efp.org/for-patients/dental-implants/dental-implants-explained/",
      },
    ],
    faqs: [
      {
        question: "Hangi implant markası en iyisi?",
        answer:
          "Tüm hastalar için geçerli bir 'en iyi marka' yoktur. Seçim; kemik hacminiz, eksik diş bölgesi, protetik plan ve varsa titanyum hassasiyetiniz değerlendirilerek yapılır. Marka kadar önemli olan, o sistemin protetik parçalarının yıllar sonra da tedarik edilebilmesidir.",
      },
      {
        question: "Titanyum implant mı, zirkonyum implant mı?",
        answer:
          "Titanyum implantlar en yaygın kullanılan gruptur ve uzun vadeli klinik verisi geniştir. Zirkonyum implantlar metal içermez; titanyuma hassasiyet bildiren veya dişeti bölgesinde gri yansıma istemeyen hastalarda alternatif olarak değerlendirilir. Karar klinik muayene sonrasında verilir.",
      },
      {
        question: "Ucuz implant yaptırmakta sakınca var mı?",
        answer:
          "Riskli olan fiyatın kendisi değil, belgelendirmesi izlenemeyen ve protetik parça tedariki güvence altında olmayan sistemlerdir. Yıllar sonra basit bir vida değişimi için parça bulunamazsa tedavinin baştan yapılması gerekebilir. Sistemin CE ve ÜTS kaydını sormanız önerilir.",
      },
      {
        question: "İmplantımın markasını öğrenebilir miyim?",
        answer:
          "Evet, bu hakkınızdır. Yerleştirilen implantın markası, barkodu ve seri numarası hasta dosyanıza işlenir. Talep ettiğinizde size de verilir; ileride başka bir hekime başvurmanız gerekirse bu bilgi tedavinin devamı için gereklidir.",
      },
      {
        question: "İmplant fiyatını sadece marka mı belirler?",
        answer:
          "Hayır. Uygulanacak implant sayısı, greft veya sinüs yükseltme ihtiyacı, üst yapı türü ve seans sayısı toplam ücreti doğrudan etkiler. Bu nedenle yalnızca marka üzerinden yapılan karşılaştırma yanıltıcı olur; net bilgi muayene sonrasında verilir.",
      },
    ],
  },

  {
    slug: "dis-protezi-cesitleri",
    title: "Diş Protezi Çeşitleri: Sabit mi, Hareketli mi?",
    excerpt:
      "Zirkonyum köprü, implant üstü protez, tam ve bölümlü damak: protez türlerinin farkları, ömürleri ve hangi durumda hangisinin tercih edildiği.",
    date: "2026-08-20",
    updatedAt: "2026-12-24",
    readTime: "8 dk",
    category: "Protez",
    authorSlug: "dr-musa-burak-sakar",
    serviceSlug: "protez-zirkonyum",
    whatsappMessage:
      "Merhaba, diş protezi seçenekleri hakkında bilgi almak ve muayene randevusu oluşturmak istiyorum.",
    content: `
Kısa cevap: Diş protezleri sabit ve hareketli olarak ikiye ayrılır. Kaplama, köprü ve implant üstü dişler sabittir; tam ve bölümlü protezler çıkarılıp temizlenir. Seçim eksik diş sayısına, kemiğe, komşu dişlerin durumuna ve bütçeye göre yapılır.

## Protezler ikiye ayrılır

- **Sabit protezler:** Ağızda çıkarılmadan kalır. Kron, köprü ve implant üstü protezler bu gruptadır. Kendi dişiniz gibi kullanılır.
- **Hareketli protezler:** Hasta tarafından takılıp çıkarılır. Tam damak ve bölümlü protezler bu gruptadır. Temizliği kolaydır ama alışma süresi gerektirir.

Kararı belirleyen ilk soru şudur: destek alınacak sağlam diş veya kemik var mı?

## Zirkonyum kron ve köprü

Tek diş eksikliğinde veya birkaç dişin yan yana kaybedildiği durumlarda, komşu dişlerden destek alınarak köprü yapılabilir. Zirkonyum altyapı ışığı doğal diş minesine benzer şekilde geçirdiği için görünüm canlıdır; metal içermediğinden dişetinde gri hat oluşturmaz.

Dezavantajı: köprü için komşu dişlerin aşındırılması gerekir. O dişler sağlamsa, bu durum implanta göre bir kayıptır.

> Komşu dişleriniz sağlamsa ve tek diş eksikse, köprü yerine implant çoğu vakada daha koruyucu bir seçenektir; karar tomografi sonrası verilir.

## İmplant üstü protez

Çene kemiğine yerleştirilen implantlardan destek alan sabit veya çıkarılabilir protezlerdir. Komşu dişlere dokunulmaz, çiğneme kuvveti doğrudan kemiğe aktarılır.

Tam dişsizlikte özellikle alt çenede "overdenture" adı verilen çözüm sık tercih edilir: 2-4 implant üzerine oturan, hasta tarafından çıkarılabilen ve oynaması belirgin şekilde azalan protez. Alt tam damağın kaymasından şikâyet eden hastalarda konfor farkı belirgindir.

## Tam damak protezi

Hiç dişi kalmamış hastalarda uygulanır. Emme etkisiyle tutunur; üst çenede damak yüzeyi geniş olduğu için tutuculuk genellikle iyidir, alt çenede dil hareketleri nedeniyle daha zordur.

Alışma süreci gerçektir: ilk haftalarda konuşma ve çiğnemede zorlanma normaldir. Kemik zamanla eriyeceği için birkaç yılda bir besleme (rebazaj) veya yenileme gerekir.

## Bölümlü protez

Bazı dişleri duran hastalarda, kalan dişlere kancalarla tutunan çıkarılabilir protezdir. Ekonomik ve hızlı bir çözümdür; ancak kancaların görünürlüğü ve destek dişler üzerindeki yük dezavantajlarıdır. Hassas tutuculu (precision attachment) tasarımlarda kanca görünmez.

## Karşılaştırma

- **Konfor:** İmplant üstü sabit protez > zirkonyum köprü > bölümlü protez > tam damak
- **Komşu dişi koruma:** İmplant üstü protez, diğer tüm seçeneklerden üstündür
- **Tedavi süresi:** Köprü ve hareketli protezler haftalar; implantlı çözümler aylar sürer
- **Bakım:** Sabit protezlerde ara yüz fırçası ve düzenli profesyonel temizlik; hareketli protezlerde günlük çıkarıp temizleme
- **Ömür:** Zirkonyum kron/köprü ortalama 10-15 yıl; implant gövdesi düzenli bakımla çok daha uzun; hareketli protezler kemik değişimine bağlı olarak birkaç yılda bir yenilenir

## Bakım her seçenekte belirleyici

Sabit protezlerde en sık karşılaşılan sorun, kron kenarındaki dişeti iltihabıdır. Ara yüz fırçası ve altı aylık profesyonel temizlik, protezin ömrünü doğrudan uzatır. Hareketli protezlerde ise gece çıkarılıp temiz suda bekletilmesi, hem dokunun dinlenmesini hem de protezin deforme olmamasını sağlar.

> Diş sıkma (bruksizm) varsa gece plağı önerilir; aksi hâlde protez üzerindeki aşırı yük kırılmalara yol açabilir.

## Karar nasıl veriliyor?

Muayenede kalan dişlerin sağlamlığı, dişeti durumu, kapanış ilişkisi ve çene kemiği hacmi değerlendirilir; gerekirse panoramik röntgen alınır veya tomografi istenir. Ardından uygun seçenekler ömür, süre ve maliyet açısından yan yana anlatılır. Çoğu hastada birden fazla seçenek uygundur; tercih birlikte yapılır.

Protez tedavilerimizi [Protez ve Zirkonyum sayfamızda](/hizmetler/protez-zirkonyum), implant seçeneklerini ise [İmplant Tedavisi sayfamızda](/hizmetler/implant-tedavisi) ayrıntılı anlatıyoruz.

Size hangi protezin uygun olduğunu öğrenmek için WhatsApp'tan yazabilir ya da doğrudan arayabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dentures",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10900-dentures",
      },
      {
        title: "Implant Supported Dentures",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/24303-implant-supported-dentures",
      },
    ],
    faqs: [
      {
        question: "Sabit protez mi hareketli protez mi daha iyi?",
        answer:
          "Genel bir üstünlük sıralaması yapılamaz. Sabit protezler konfor ve doğallık açısından öndedir ancak yeterli destek dişi veya kemik gerektirir. Hareketli protezler daha geniş vakada uygulanabilir ve maliyeti düşüktür. Karar; kalan diş sayısı, kemik hacmi ve beklentinize göre muayenede verilir.",
      },
      {
        question: "Protez alışma süreci ne kadar sürer?",
        answer:
          "Sabit protezlerde birkaç gün içinde alışma sağlanır. Hareketli protezlerde, özellikle ilk kez kullanılıyorsa konuşma ve çiğnemeye alışma 2-4 hafta sürebilir. Bu dönemde birkaç kontrol randevusu ile bası noktaları düzeltilir.",
      },
      {
        question: "Protez kaç yılda bir yenilenir?",
        answer:
          "Zirkonyum kron ve köprüler doğru bakımla ortalama 10-15 yıl kullanılır. Hareketli protezler ise çene kemiğindeki değişime bağlı olarak birkaç yılda bir besleme veya yenileme gerektirir. Altı aylık kontroller bu süreyi uzatır.",
      },
      {
        question: "Protez yaptırırken komşu dişlerim kesilir mi?",
        answer:
          "Köprü planlanıyorsa destek alınacak komşu dişlerin aşındırılması gerekir. İmplant üstü protezde ise komşu dişlere dokunulmaz. Bu, sağlam komşu dişi olan hastalarda implantın en önemli avantajıdır.",
      },
    ],
  },
  {
    slug: "estetik-dis-hekimligi-nedir",
    title: "Estetik Diş Hekimliği Nedir? Lamina, Zirkonyum ve Gülüş Tasarımı",
    excerpt:
      "Lamina veneer, zirkonyum kaplama, bonding ve gülüş tasarımı arasındaki farklar; hangi durumda hangisi uygulanır, diş kesilmesi şart mı?",
    date: "2026-08-20",
    updatedAt: "2026-12-24",
    readTime: "8 dk",
    category: "Estetik Diş Hekimliği",
    authorSlug: "dr-berna-kalkan-yardim",
    serviceSlug: "protez-zirkonyum",
    whatsappMessage:
      "Merhaba, estetik diş tedavileri ve gülüş tasarımı hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Estetik diş hekimliği; beyazlatma, bonding, lamina ve kaplama gibi işlemlerle dişlerin rengini, şeklini ve dizilimini iyileştirmeyi amaçlar. Uygun yaklaşım, hedefe en az müdahaleyle ulaşan seçenekten başlamaktır.

Estetik diş hekimliği tek bir işlem değil, dişlerin rengini, formunu ve dizilimini yüz hatlarıyla uyumlu hâle getirmeyi amaçlayan bir planlama yaklaşımıdır. Aynı sonuca birden çok yoldan ulaşılabilir; hangisinin uygun olduğu dişin mevcut durumuna bağlıdır.

## En az müdahaleden en fazlasına

Estetik planlamada temel ilke, hedefe ulaştıran en az müdahaleli yöntemi seçmektir. Sıralama genellikle şöyledir:

1. Diş beyazlatma: Yalnızca renk sorunu varsa hiçbir aşındırma gerekmez.
2. Bonding (kompozit düzenleme): Küçük kırık, aralık veya şekil bozukluğu kompozit ile tek seansta düzeltilir.
3. Lamina veneer: Dişin yalnızca ön yüzüne ince porselen yaprakçık uygulanır; minimal aşındırma gerekir.
4. Zirkonyum kron: Diş büyük ölçüde madde kaybetmiş veya kanal tedavili ise tam kaplama yapılır.

> Sıra atlanmamalıdır. Renk sorunu beyazlatma ile çözülebilecekken doğrudan kaplamaya geçmek, geri dönüşü olmayan diş dokusu kaybı demektir.

## Lamina veneer

Ön dişlerin görünen yüzeyine uygulanan, yaklaşık 0,3-0,7 mm kalınlığında porselen yaprakçıklardır. Renk, form ve küçük diziliş bozukluklarını düzeltir.

Avantajı: diş dokusundan çok az aşındırma gerektirir, ışık geçirgenliği doğala yakındır, leke tutmaz.

Uygun olmadığı durumlar: dişte ileri düzey madde kaybı, kanal tedavisi görmüş kırılgan dişler, şiddetli diş sıkma alışkanlığı. Bu vakalarda tam kaplama daha güvenlidir.

## Zirkonyum kaplama

Metal içermeyen, beyaz ve yarı geçirgen zirkonyum oksit altyapı üzerine porselen uygulanır. Dişin tamamını sarar.

Metal destekli porselene göre farkı: ışığı geçirdiği için görünüm daha canlıdır ve yıllar içinde dişeti çekildiğinde kaplamanın dibinde gri hat oluşmaz. Metal içermediğinden alerji riski de yoktur.

## Bonding — tek seanslık çözüm

Kompozit dolgu maddesinin diş yüzeyine şekillendirilerek uygulanmasıdır. Diş aralıkları, küçük kırıklar ve kenar düzensizlikleri tek seansta düzeltilebilir. Aşındırma gerekmez veya çok azdır.

Sınırı: kompozit porselen kadar leke tutmaz değildir; çay, kahve ve sigara kullanımında birkaç yılda bir parlatma veya yenileme gerekebilir.

## Gülüş tasarımı ne demek?

Yukarıdaki işlemlerden birini ya da birkaçını, tek tek dişler yerine gülüşün bütünü düşünülerek planlamaktır. Diş boyu, orta hat, dişeti seviyesi, dudak hareketi ve yüz simetrisi birlikte değerlendirilir.

Dijital gülüş tasarımında fotoğraf, video ve ağız içi tarama verileri bilgisayarda birleştirilir; sonuç tedaviye başlamadan önce ekranda modellenir. İstenirse bu model geçici bir prova olarak dişlerin üzerine uygulanır ve aynada gerçek boyutta değerlendirilir.

## Diş kesilmesi şart mı?

Hayır. Bazı vakalarda beyazlatma ve şeffaf plak tedavisiyle hiç aşındırma yapılmadan sonuç alınır. Lamina veneer uygulanacaksa minimal düzeyde aşındırma gerekir; tam kaplama ise yalnızca diş zaten madde kaybetmişse gündeme gelir.

Ne kadar müdahale gerektiği planlama aşamasında netleşir ve sizden onay alınmadan hiçbir işlem yapılmaz.

## Doğal görünüm nasıl sağlanır?

Doğal sonucun anahtarı dişleri olabildiğince beyaz ve simetrik yapmak değil, oranları yüze uydurmaktır. Yaş, cinsiyet, dudak yapısı ve mesleki beklenti seçilecek tonu ve formu doğrudan etkiler.

> Aşırı beyaz ve tamamen simetrik dişler ilk bakışta çarpıcı görünse de yapay algılanır; hafif asimetri ve doğal yüzey dokusu tasarımın bilinçli parçasıdır.

## Öncesinde çözülmesi gerekenler

Estetik işlemler öncesinde dişeti sağlığı, çürükler ve kapanış bozuklukları giderilir. Aktif dişeti iltihabı varken yapılan kaplamalar kısa sürede kenar uyumsuzluğu ve renklenme gösterir. Diş sıkma varsa gece plağı planlanır.

Estetik tedavilerimizi [Protez ve Zirkonyum sayfamızda](/hizmetler/protez-zirkonyum) ve [Diş Beyazlatma sayfamızda](/hizmetler/dis-beyazlatma) ayrıntılı bulabilirsiniz. Uygulamaları [hekimlerimiz](/hekimler) yürütmektedir.

Kendi gülüşünüz için hangi yöntemin uygun olduğunu öğrenmek isterseniz WhatsApp'tan yazabilir ya da telefonla ulaşabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Cosmetic Dentistry",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23914-cosmetic-dentistry",
      },
      {
        title: "Dental Veneers",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers",
      },
    ],
    faqs: [
      {
        question: "Lamina mı zirkonyum mu tercih edilmeli?",
        answer:
          "Diş büyük ölçüde sağlamsa ve sorun renk ya da hafif form bozukluğuysa lamina veneer daha koruyucudur; çok az aşındırma gerektirir. Diş madde kaybetmiş, kanal tedavisi görmüş veya kırılgansa zirkonyum tam kaplama daha güvenlidir.",
      },
      {
        question: "Estetik tedavi sonrası dişlerim hassas olur mu?",
        answer:
          "Aşındırma yapılan vakalarda ilk günlerde geçici sıcak-soğuk hassasiyeti görülebilir; genellikle birkaç gün içinde geçer. Geçici kaplama döneminde hassasiyet daha belirgin olabilir, kalıcı kaplama sonrası azalır.",
      },
      {
        question: "Gülüş tasarımı kaç seansta biter?",
        answer:
          "Yalnızca kaplama içeren vakalar genellikle 1-2 hafta içinde tamamlanır. Ortodonti, dişeti düzenlemesi veya implant gerektiren kapsamlı planlar aylar sürebilir. Süre, ilk planlamada takvimle birlikte paylaşılır.",
      },
      {
        question: "Sonucu önceden görebilir miyim?",
        answer:
          "Evet. Dijital tasarımda yeni gülüşünüz ekranda modellenir; istenirse geçici bir prova (mock-up) olarak dişlerinizin üzerine uygulanır ve aynada gerçek boyutta değerlendirirsiniz. Onayınızdan sonra kalıcı işleme geçilir.",
      },
    ],
  },
  /*
   * Popüler tedavi rehberleri (29.10.2026). Hekim adına yazılmadı; yazar
   * kurum olarak işaretlenir. KLİNİSYEN ONAYI BEKLİYOR.
   */
  {
    slug: "hollywood-smile-nedir",
    title: "Hollywood Smile Nedir? Kimlere Uygulanır, Süreç Nasıl İşler?",
    excerpt:
      "Hollywood Smile’ın ne olduğu, lamina ve zirkonyum seçenekleri, kimler için uygun olduğu, kaç günde tamamlandığı ve doğal görünüm için dikkat edilmesi gerekenler.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    category: "Gülüş Tasarımı",
    serviceSlug: "gulus-tasarimi",
    whatsappMessage: "Merhaba, Hollywood Smile ve gülüş tasarımı hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Hollywood Smile, gülerken görünen dişlerin lamina veya zirkonyumla birlikte yenilendiği kapsamlı bir gülüş tasarımıdır. Yalnızca kaplama içeren planlar çoğu vakada 1–3 hafta sürer. Diş aşındırması kalıcı olduğundan karar öncesinde tasarımı ağızda prova etmek önemlidir.

Hollywood Smile, ön bölgede gülerken görünen dişlerin (genellikle üst ve alt çenede 8–10 diş) lamina veneer veya zirkonyum kaplamalarla aynı plan içinde yenilendiği kapsamlı gülüş tasarımına verilen addır. Tıbbi bir terim değil, gülüş tasarımının en bilinen uygulama biçimini anlatan yaygın bir ifadedir.

## Hollywood Smile ile gülüş tasarımı arasındaki fark

Gülüş tasarımı; dişlerin rengini, boyunu, formunu ve dizilimini yüz hatlarıyla birlikte planlayan genel yaklaşımdır. Bu plan bazen yalnızca beyazlatma ve birkaç dişte bonding ile tamamlanır. Hollywood Smile ise planın ön dişlerin tamamına porselen veya zirkonyum uygulanarak hayata geçirildiği halidir.

> Her gülüş tasarımı Hollywood Smile değildir. Daha az müdahaleyle aynı uyum sağlanabiliyorsa önce o seçenek değerlendirilir.

## Hangi materyaller kullanılır?

- Lamina veneer: Dişin yalnızca ön yüzüne yapıştırılan ince porselen yaprakçıklar. Diş dokusu büyük ölçüde sağlamsa tercih edilir; aşındırma minimaldir.
- Zirkonyum kaplama: Dişi tamamen saran, metal içermeyen kron. Dişte büyük dolgu, kırık veya kanal tedavisi varsa daha uygundur.
- Karma planlar: Aynı gülüşte bazı dişlere lamina, bazılarına zirkonyum uygulanabilir; renk uyumu laboratuvarda birlikte ayarlanır.

## Kimler için uygundur?

Renk değişikliği beyazlatmaya yanıt vermeyen, dişlerinde form bozukluğu, aralık, aşınma veya eski ve renklenmiş kaplamaları olan yetişkinler değerlendirilebilir. Aktif diş eti iltihabı, tedavi edilmemiş çürükler veya ileri kapanış bozuklukları varsa bunlar önce tedavi edilir. Ciddi diş sıkma alışkanlığı olanlarda gece plağı planlanır.

## Süreç adım adım

1. Muayene, fotoğraf ve ölçü: Beklentiniz dinlenir, yüz ve gülüş oranları değerlendirilir.
2. Dijital tasarım: Yeni gülüş bilgisayarda modellenir.
3. Prova (mock-up): Tasarım geçici materyalle dişlerinize uygulanır; aynada gerçek boyutta görürsünüz.
4. Hazırlık ve ölçü: Onayınızdan sonra dişler hazırlanır, geçici kaplamalar takılır.
5. Uygulama: Kalıcı lamina veya zirkonyumlar prova edilip yapıştırılır.

Yalnızca kaplama içeren planlar çoğu vakada 1–3 hafta içinde tamamlanır. Ortodonti veya implant gerekiyorsa süre uzar.

## Doğal görünüm için nelere dikkat edilir?

Aşırı beyaz tonlar ve birbirinin aynısı formlar yapay algılanabilir. Doğal bir sonuç için renk cilt ve göz tonuna, diş boyu dudak hareketine, form yüz tipine göre seçilir. Hafif asimetri ve yüzey dokusu tasarımın bilinçli parçalarıdır.

## Bakım

Lamina ve zirkonyum çürümez; ancak altındaki diş ve diş eti çürüyebilir veya iltihaplanabilir. Günde iki kez fırçalama, diş ipi veya ara yüz fırçası ve 6 ayda bir kontrol önerilir. Sert cisimleri (kalem, çekirdek, buz) ısırmaktan kaçınılmalıdır.

Ayrıntılar için [Gülüş Tasarımı sayfamıza](/hizmetler/gulus-tasarimi) ve [Lamina Veneer sayfamıza](/hizmetler/lamina-veneer) göz atabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental Veneers",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers",
      },
      {
        title: "Cosmetic Dentistry",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23914-cosmetic-dentistry",
      },
    ],
    faqs: [
      {
        question: "Hollywood Smile kaç günde yapılır?",
        answer:
          "Yalnızca lamina veya zirkonyum içeren planlar çoğu vakada 1–3 hafta içinde, genellikle 3–4 randevuda tamamlanır. Ön tedavi gerekiyorsa süre uzar.",
      },
      {
        question: "Hollywood Smile için dişler kesilir mi?",
        answer:
          "Lamina veneerde dişin ön yüzünden minimal, zirkonyum kaplamada daha fazla aşındırma yapılır. Bazı uygun vakalarda aşındırmasız lamina değerlendirilebilir.",
      },
      {
        question: "Hollywood Smile herkese uygun mu?",
        answer:
          "Hayır. Diş eti hastalığı, tedavi edilmemiş çürük veya ileri kapanış bozukluğu olanlarda önce bu sorunlar giderilir. Uygunluk muayene sonrası belirlenir.",
      },
    ],
  },
  {
    slug: "gulus-tasarimi-nasil-yapilir",
    title: "Gülüş Tasarımı Nasıl Yapılır? Dijital Planlama ve Prova",
    excerpt:
      "Dijital gülüş tasarımında fotoğraf, ölçü ve prova (mock-up) aşamaları; hangi tedavilerin plana girebileceği ve sonucu önceden görmenin yolu.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Gülüş Tasarımı",
    serviceSlug: "gulus-tasarimi",
    whatsappMessage: "Merhaba, gülüş tasarımı için bilgi almak istiyorum.",
    content: `
Kısa cevap: Gülüş tasarımı muayene, fotoğraf ve ölçüyle başlar; dijital tasarım hazırlanır, ağızda prova edilir ve onayınızdan sonra kalıcı işleme geçilir. Yalnızca kaplama içeren planlar çoğu vakada 1–3 hafta sürer.

Gülüş tasarımı, tek tek dişler yerine gülüşün bütününü yüzünüzle birlikte planlamaktır. Amaç dişleri olabildiğince beyaz veya simetrik yapmak değil; renk, form ve oranı yüz hatlarınıza uygun hale getirmektir.

## Planlamada neler değerlendirilir?

- Orta hat: Ön dişlerin ortası ile yüzün orta çizgisinin uyumu.
- Diş boyu ve genişlik oranı: Ön dişlerin birbirine ve yüze oranı.
- Diş eti çizgisi: Gülerken görünen diş eti miktarı ve seviyesi.
- Dudak hareketi: Konuşurken ve gülerken dişlerin ne kadar göründüğü.
- Renk: Cilt ve göz tonu, yaş ve kişisel beklenti.

## Dijital tasarım

Yüz ve gülüş fotoğrafları, gerektiğinde kısa bir video ve ağız içi ölçüler birleştirilerek yeni gülüş bilgisayarda modellenir. Bu aşamada farklı diş formları ve boyları karşılaştırılabilir.

## Prova (mock-up)

Tasarım, dişlerinize herhangi bir aşındırma yapılmadan geçici bir materyalle uygulanabilir. Böylece yeni gülüşünüzü aynada, konuşurken ve gülerken gerçek boyutta değerlendirirsiniz. Değişiklik istenirse tasarım bu aşamada güncellenir.

> Kalıcı işleme, yalnızca prova sonrası onayınızla geçilir.

## Hangi tedaviler plana girebilir?

Gülüş tasarımı bir tedavi paketi değil, bir plandır. Plana; [diş beyazlatma](/hizmetler/dis-beyazlatma), kompozit bonding, [lamina veneer](/hizmetler/lamina-veneer), [zirkonyum kaplama](/hizmetler/protez-zirkonyum), diş eti düzenlemesi, [ortodonti](/hizmetler/ortodonti) veya eksik dişler için [implant](/hizmetler/implant-tedavisi) girebilir. En az müdahaleyle hedefe ulaşan seçenek önceliklidir.

## Ön tedaviler

Çürükler, diş taşı ve diş eti iltihabı estetik işlemlerden önce tedavi edilir. Aktif iltihap varken yapılan kaplamalarda kenar uyumu ve renk bozulabilir. Diş sıkma varsa [gece plağı](/hizmetler/gece-plagi-bruksizm) planlanır.

## Ne kadar sürer?

Yalnızca kaplama içeren planlar çoğu vakada 1–3 hafta sürer. Ortodonti veya implant içeren kapsamlı planlar aylar alabilir; takvim muayene sonrası yazılı olarak paylaşılır.
    `.trim(),
    sources: [
      {
        title: "Cosmetic Dentistry",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23914-cosmetic-dentistry",
      },
      {
        title: "Dental Veneers",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers",
      },
    ],
    faqs: [
      {
        question: "Gülüş tasarımı sonucunu önceden görebilir miyim?",
        answer:
          "Evet. Dijital tasarım ekranda gösterilir ve istenirse aşındırma yapılmadan geçici bir prova (mock-up) olarak dişlerinize uygulanır.",
      },
      {
        question: "Gülüş tasarımı için kaplama şart mı?",
        answer:
          "Hayır. Bazı vakalarda beyazlatma ve bonding yeterli olabilir. Kaplama gerekip gerekmediği muayene ve tasarım sonrası belirlenir.",
      },
    ],
  },
  {
    slug: "lamina-mi-zirkonyum-mu",
    title: "Lamina mı Zirkonyum mu? Farkları ve Hangisi Size Uygun",
    excerpt:
      "Lamina veneer ile zirkonyum kaplama arasındaki farklar: aşındırma miktarı, dayanıklılık, estetik, hangi durumda hangisinin tercih edildiği.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Estetik Diş Hekimliği",
    serviceSlug: "lamina-veneer",
    whatsappMessage: "Merhaba, lamina ve zirkonyum seçenekleri hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Diş sağlamsa ve yalnızca renk ya da şekil değişecekse genellikle lamina; büyük dolgu, kırık veya ciddi madde kaybı varsa zirkonyum kaplama düşünülür. Lamina dişin ön yüzünü, zirkonyum tamamını kaplar ve daha fazla aşındırma gerektirir.

Lamina veneer ve zirkonyum kaplama, gülüş tasarımında en sık kullanılan iki yöntemdir. İkisi de estetik sonuç verebilir; aralarındaki temel fark, dişin ne kadarını kapladıkları ve ne kadar aşındırma gerektirdikleridir.

## Kısa karşılaştırma

- Kapsadığı alan: Lamina yalnızca dişin ön yüzünü, zirkonyum dişin tamamını kaplar.
- Aşındırma: Lamina minimal (çoğunlukla mine sınırında), zirkonyum daha fazla aşındırma gerektirir.
- Uygun diş: Lamina büyük ölçüde sağlam dişler için, zirkonyum madde kaybı olan, kırık veya kanal tedavili dişler için uygundur.
- Kullanım bölgesi: Lamina daha çok ön dişlerde, zirkonyum ön ve arka dişlerde kullanılabilir.
- Köprü: Eksik diş varsa lamina ile köprü yapılamaz; zirkonyum köprü veya implant üstü kron gerekir.

## Ne zaman lamina?

Renk değişikliği beyazlatmaya yanıt vermiyorsa, dişlerde küçük kırık, aralık veya form bozukluğu varsa ve diş dokusu büyük ölçüde sağlamsa lamina daha koruyucu bir seçenektir. Lamina genellikle lityum disilikat (E-max gibi) veya feldspatik cam seramikten üretilir.

## Ne zaman zirkonyum?

Dişte büyük dolgular, kırıklar, kanal tedavisi veya eski kaplamalar varsa; arka dişlerde yüksek çiğneme kuvveti söz konusuysa ya da eksik diş köprüyle tamamlanacaksa zirkonyum tercih edilebilir.

> Aynı gülüş planında bazı dişlere lamina, bazılarına zirkonyum uygulanabilir. Laboratuvarda renk uyumu birlikte ayarlanır.

## Diş sıkma ve dayanıklılık

Ciddi diş sıkma (bruksizm) hem lamina hem zirkonyum için risk oluşturur; laminada kırılma riski daha belirgin olabilir. Bu hastalarda [gece plağı](/hizmetler/gece-plagi-bruksizm) önerilir.

## Karar nasıl verilir?

Seçim; dişlerin mevcut durumu, kapanış, diş eti sağlığı ve estetik beklentiye göre muayenede yapılır. Dijital tasarım ve prova, iki seçeneğin görünümünü karşılaştırmaya yardımcı olur. Ayrıntılar için [Lamina Veneer](/hizmetler/lamina-veneer) ve [Zirkonyum Kaplama](/hizmetler/protez-zirkonyum) sayfalarımıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental Veneers",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers",
      },
      {
        title: "Dental Crowns",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10923-dental-crowns",
      },
    ],
    faqs: [
      {
        question: "Lamina mı daha dayanıklı zirkonyum mu?",
        answer:
          "Zirkonyum daha yüksek kırılma direncine sahiptir ve tam kaplama olduğu için arka dişlerde de kullanılabilir. Lamina ise doğru vakada, uygun bakım ve kontrollerle uzun süre kullanılabilir.",
      },
      {
        question: "Lamina ile zirkonyum aynı gülüşte kullanılabilir mi?",
        answer:
          "Evet. Dişlerin durumuna göre bazılarına lamina, bazılarına zirkonyum uygulanabilir; renk uyumu laboratuvarda sağlanır.",
      },
    ],
  },
  {
    slug: "all-on-4-mu-all-on-6-mi",
    title: "All-on-4 mü All-on-6 mı? Dişsiz Çenede Sabit Diş Seçenekleri",
    excerpt:
      "Tamamen dişsiz çenede dört veya altı implant üzerine sabit protez: farkları, kemik gereksinimi, süreç ve hibrit protez seçenekleri.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    category: "İmplant",
    serviceSlug: "all-on-4-implant",
    whatsappMessage: "Merhaba, All-on-4 ve All-on-6 hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: İkisinden biri herkes için daha iyi değildir. Arka bölgede kemik sınırlıysa All-on-4 ek kemik işlemini önleyebilir; kemik yeterliyse All-on-6 yükü daha fazla implanta dağıtır. Karar kemik ölçümü, kapanış ve genel sağlığa göre verilir.

All-on-4 ve All-on-6, tamamen dişsiz veya dişleri kurtarılamayacak durumdaki bir çenede, sırasıyla dört veya altı implant üzerine hasta tarafından çıkarılmayan sabit bir protez yapılmasıdır. İkisi de hareketli takma dişe alternatif olarak değerlendirilir.

## Temel fark

- İmplant sayısı: All-on-4’te 4, All-on-6’da 6 implant kullanılır.
- Yük dağılımı: Altı implant, çiğneme kuvvetini daha fazla noktaya dağıtır.
- Kemik gereksinimi: All-on-4’te arka implantlar açılı yerleştirildiği için, arka bölgede kemik sınırlı olsa bile ek kemik işlemine gerek kalmayabilir. All-on-6 için arka bölgelerde de yeterli kemik gerekir.
- Ek işlem: Kemik yetersizse All-on-6 öncesinde [kemik grefti veya sinüs lifting](/hizmetler/kemik-grefti-sinus-lifting) gerekebilir.

## Hangisi daha iyi?

Biri diğerinden her durumda daha iyi değildir. Üst çene mi alt çene mi olduğu, kemik hacmi, kapanış kuvvetleri, diş sıkma alışkanlığı ve protez tasarımı birlikte değerlendirilir. Karar muayene ve görüntüleme sonrası verilir.

## Süreç

1. Muayene ve röntgen yapılır; gerekirse görüntüleme merkezinde tomografi çektirilerek kemik ölçülür, genel sağlık değerlendirilir.
2. Gerekli çekimler ve implantların yerleştirilmesi genellikle tek cerrahi seansta yapılır.
3. İmplantların başlangıç stabilitesi yeterliyse kısa sürede geçici sabit protez takılabilir. Bu, önceden garanti edilemez.
4. Kemik kaynaşması için birkaç aylık iyileşme sonrası kalıcı protez yapılır.

## Kalıcı protez seçenekleri

Kalıcı üst yapı, akrilik veya kompozit dişli [hibrit protez](/hizmetler/hibrit-protez) ya da zirkonyum esaslı köprü olabilir. Hibrit protez kayıp diş eti dokusunu da tamamlar; zirkonyum farklı bir estetik, dayanıklılık ve onarım profiline sahiptir.

## Bakım

Protezin altı ara yüz fırçası veya ağız duşu ile temizlenmeli, düzenli kontrollerde profesyonel temizlik yapılmalıdır. Sigara ve kontrolsüz diyabet implant sağlığını olumsuz etkileyebilir.

Ayrıntılar: [All-on-4](/hizmetler/all-on-4-implant), [All-on-6](/hizmetler/all-on-6-implant), [Hibrit Protez](/hizmetler/hibrit-protez).
    `.trim(),
    sources: [
      {
        title: "Implant Supported Dentures",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/24303-implant-supported-dentures",
      },
    ],
    faqs: [
      {
        question: "All-on-4 ile aynı gün diş takılır mı?",
        answer:
          "Bazı vakalarda implantlar yerleştirildikten sonra kısa sürede geçici sabit protez takılabilir. Bu, implantların başlangıç stabilitesine bağlıdır ve önceden garanti edilemez.",
      },
      {
        question: "Kemiğim az, All-on-6 yapılabilir mi?",
        answer:
          "Kemik grefti veya sinüs lifting ile kemik hacmi artırılabilir ya da açılı implantlarla All-on-4 değerlendirilebilir. Karar tomografi sonrası verilir.",
      },
    ],
  },
  {
    slug: "dis-sikma-bruksizm-gece-plagi",
    title: "Diş Sıkma (Bruksizm): Belirtiler, Zararları ve Gece Plağı",
    excerpt:
      "Gece diş sıkma ve gıcırdatmanın belirtileri, dişlere ve kaplamalara etkisi, gece plağının ne işe yaradığı ve nasıl kullanıldığı.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "5 dk",
    category: "Genel Diş Sağlığı",
    serviceSlug: "gece-plagi-bruksizm",
    whatsappMessage: "Merhaba, diş sıkma ve gece plağı hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Sabahları çene yorgunluğu, baş ağrısı ve dişlerde aşınma diş sıkmanın sık belirtileridir. Kişiye özel gece plağı dişleri korur ama sıkmayı tamamen ortadan kaldırmaz; stres ve uyku sorunları gibi nedenlerin de ele alınması gerekir.

Bruksizm, dişlerin farkında olmadan sıkılması veya gıcırdatılmasıdır. Gündüz de görülebilir; ancak en sık uykuda ortaya çıkar ve çoğu kişi bunu fark etmez.

## Belirtiler

- Sabahları çene, şakak veya kulak çevresinde ağrı ve yorgunluk
- Dişlerde düzleşme, aşınma ve minede çatlaklar
- Sıcak-soğuk hassasiyeti
- Çene ekleminde ses veya ağzı açarken zorlanma
- Yanak içinde ve dil kenarında diş izleri
- Eşinizin gece gıcırdatma sesi duyması

## Neden olur?

Stres ve kaygı, uyku düzensizlikleri, bazı ilaçlar, kafein ve alkol tüketimi ile kapanış bozuklukları ilişkili faktörler arasında sayılır. Nedenler kişiden kişiye değişir.

## Dişlere ve kaplamalara etkisi

Sıkma sırasında oluşan kuvvet normal çiğnemenin çok üzerine çıkabilir. Uzun dönemde minede aşınma, dolgu ve kaplamalarda kırılma, lamina veneerlerde çatlama görülebilir. [Gülüş tasarımı](/hizmetler/gulus-tasarimi) veya [lamina](/hizmetler/lamina-veneer) yaptıracak hastalarda bu nedenle diş sıkma muayenede mutlaka değerlendirilir.

## Gece plağı ne işe yarar?

Kişiye özel ölçüyle hazırlanan gece plağı (oklüzal splint) diş sıkmayı tamamen ortadan kaldırmaz; ancak kuvveti dağıtarak dişleri ve restorasyonları korur, çene kaslarındaki yükü azaltmaya yardımcı olur. Hazır plaklar kapanışa uymayabileceği için hekim tarafından ayarlanan plak daha uygundur.

## Kullanım ve temizlik

Plak her gece takılır, sabah ılık su ve yumuşak fırçayla temizlenir, sıcak suya konmaz ve havalandırmalı kabında saklanır. Kontrol randevularında aşınma ve uyum kontrol edilir.

Ayrıntılar için [Diş Sıkma ve Gece Plağı sayfamıza](/hizmetler/gece-plagi-bruksizm) bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Teeth grinding (bruxism)",
        publisher: "NHS",
        url: "https://www.nhs.uk/symptoms/teeth-grinding/",
      },
      {
        title: "Bruxism (Teeth Grinding)",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/diseases/10955-teeth-grinding-bruxism",
      },
    ],
    faqs: [
      {
        question: "Diş sıktığımı nasıl anlarım?",
        answer:
          "Sabah çene ağrısı, dişlerde düzleşme, hassasiyet veya yakınlarınızın duyduğu gıcırdatma sesi işaret olabilir. Muayenede dişlerdeki aşınma bulguları değerlendirilir.",
      },
      {
        question: "Gece plağı kaç yıl kullanılır?",
        answer:
          "Süre, sıkma şiddetine ve bakıma göre değişir. Aşınma ve uyum kontrol randevularında değerlendirilir; gerekirse yenilenir.",
      },
    ],
  },
  {
    slug: "sinus-lifting-nedir",
    title: "Sinüs Lifting Nedir? İmplant İçin Kemik Yetersizse",
    excerpt:
      "Üst çene arka bölgede implant için kemik yetersizse uygulanan sinüs lifting (sinüs yükseltme): açık ve kapalı yöntem, iyileşme ve dikkat edilmesi gerekenler.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "5 dk",
    category: "İmplant",
    serviceSlug: "kemik-grefti-sinus-lifting",
    whatsappMessage: "Merhaba, sinüs lifting ve kemik grefti hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Sinüs lifting, üst çenenin arka bölgesinde implant için kemik yüksekliği yetersizse sinüs tabanının yükseltilip altına greft konmasıdır. Bazı vakalarda implant aynı seansta yerleştirilir, bazılarında kemiğin oluşması için aylarca beklenir. Kemik yeterliyse bu işleme gerek yoktur.

## Ne zaman gerekir?

İhtiyaç, üç boyutlu tomografi ile ölçülen kemik yüksekliğine göre belirlenir. Kemik yeterliyse sinüs lifting gerekmez. Kısa implantlar veya açılı implantlarla yapılan All-on-4 gibi alternatifler de bazı vakalarda değerlendirilebilir.

## Kapalı ve açık yöntem

- Kapalı (krestal) yöntem: Sinüs zarı implant yuvasından az miktarda yükseltilir. Daha az kemik ihtiyacında uygulanır ve çoğu zaman implant aynı seansta yerleştirilir.
- Açık (lateral) yöntem: Yandan küçük bir pencere açılarak daha fazla kemik kazanılır. İmplant aynı seansta veya iyileşme sonrası yerleştirilebilir.

## İyileşme

Greftin kemikle kaynaşması için genellikle birkaç aylık süre gerekir. İlk günlerde şişlik, hassasiyet ve burunda hafif kanama görülebilir. Bir süre burun sümkürmekten, pipetle içmekten, uçak yolculuğundan ve ağır egzersizden kaçınılması önerilir. Sigara iyileşmeyi olumsuz etkiler.

## Riskler

Sinüs zarında yırtılma, enfeksiyon veya greftin yeterli kaynaşmaması gibi riskler vardır. Riskler işlem öncesinde ayrıntılı olarak anlatılır ve tomografi ile planlama bu riskleri azaltmayı amaçlar.

Ayrıntılar için [Kemik Grefti ve Sinüs Lifting](/hizmetler/kemik-grefti-sinus-lifting) ve [İmplant Tedavisi](/hizmetler/implant-tedavisi) sayfalarımıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Sinus Augmentation",
        publisher: "American Academy of Periodontology",
        url: "https://www.perio.org/for-patients/periodontal-treatments-and-procedures/dental-implant-procedures/sinus-augmentation/",
      },
    ],
    faqs: [
      {
        question: "Sinüs lifting sonrası implant ne zaman yapılır?",
        answer:
          "Kapalı yöntemde çoğu zaman aynı seansta, açık yöntemde vakaya göre aynı seansta veya birkaç aylık iyileşme sonrasında yapılır.",
      },
      {
        question: "Sinüs lifting ağrılı mı?",
        answer:
          "İşlem lokal anestezi altında yapılır. Sonrasında birkaç gün şişlik ve hassasiyet olabilir; önerilen ilaçlarla kontrol altına alınır.",
      },
    ],
  },
  /*
   * Yüksek arama hacimli genel sorular (29.10.2026). Yazar kurum olarak
   * işaretlenir. KLİNİSYEN ONAYI BEKLİYOR.
   */
  {
    slug: "implant-mi-kopru-mu",
    title: "İmplant mı Köprü mü? Eksik Diş İçin Hangisi Daha Uygun",
    excerpt:
      "Tek veya birkaç eksik dişte implant ile köprünün farkları: komşu dişlere etkisi, süre, bakım ve hangi durumda hangisinin önerildiği.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "İmplant",
    serviceSlug: "implant-tedavisi",
    content: `
Kısa cevap: Komşu dişler sağlamsa ve kemik uygunsa implant, bu dişlere dokunmadığı için genellikle daha koruyucudur. Komşu dişler zaten kaplama gerektiriyorsa veya cerrahi uygun değilse köprü mantıklı olabilir. Köprü haftalar, implant aylar sürer.

Eksik bir dişi tamamlamanın en yaygın iki sabit yolu implant ve köprüdür. İkisi de çiğneme ve estetiği geri kazandırabilir; aralarındaki temel fark, komşu dişlere ne kadar dokunulduğu ve kemiğin nasıl etkilendiğidir.

## Köprü nasıl yapılır?

Köprüde eksik dişin iki yanındaki dişler küçültülür ve üç parçalı (veya daha uzun) bir kaplama bu dişlere yapıştırılır. Ortadaki parça eksik dişin yerini alır.

## İmplant nasıl yapılır?

İmplantta eksik dişin yerine çene kemiğine titanyum bir vida yerleştirilir. Kemikle kaynaştıktan sonra üzerine kron yapılır. Komşu dişlere dokunulmaz.

## Karşılaştırma

- Komşu dişler: Köprüde sağlam komşu dişler aşındırılır; implantta dokunulmaz.
- Kemik: Diş kaybından sonra kemik zamanla erir. İmplant bu bölgeye yük aktararak kemiğin korunmasına yardımcı olabilir; köprüde eksik dişin altındaki kemik yüklenmez.
- Süre: Köprü genellikle 1–2 haftada tamamlanır. İmplantta kemik kaynaşması için birkaç ay beklenir.
- Cerrahi: Köprü cerrahi gerektirmez; implant küçük bir cerrahi işlemdir.
- Temizlik: Köprünün altı özel diş ipi veya ara yüz fırçasıyla temizlenmelidir; implant kendi dişiniz gibi fırçalanır.

## Hangi durumda hangisi?

Komşu dişler zaten büyük dolgulu veya kaplamalıysa köprü mantıklı olabilir. Komşu dişler sağlamsa ve kemik uygunsa implant daha koruyucudur. Kemik yetersizse [kemik grefti](/hizmetler/kemik-grefti-sinus-lifting) gerekebilir. Kontrolsüz diyabet ve yoğun sigara kullanımı implant planını etkileyebilir.

Ayrıntılar için [İmplant Tedavisi](/hizmetler/implant-tedavisi) ve [Zirkonyum Kaplama](/hizmetler/protez-zirkonyum) sayfalarımıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental implants explained",
        publisher: "European Federation of Periodontology",
        url: "https://www.efp.org/for-patients/dental-implants/dental-implants-explained/",
      },
      {
        title: "Dental treatments",
        publisher: "NHS",
        url: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/",
      },
    ],
    faqs: [
      {
        question: "İmplant mı köprü mü daha uzun ömürlü?",
        answer:
          "Süre; ağız hijyeni, kemik ve diş eti sağlığı, diş sıkma alışkanlığı ve kontrollere göre değişir. Doğru vakada ve iyi bakımla her ikisi de uzun yıllar kullanılabilir.",
      },
      {
        question: "Köprü için sağlam dişler kesilir mi?",
        answer:
          "Evet, köprünün dayanak olacağı iki komşu diş kaplama için küçültülür. Komşu dişler sağlamsa bu nedenle implant daha koruyucu bir seçenek olabilir.",
      },
    ],
  },
  {
    slug: "zirkonyum-mu-porselen-mi",
    title: "Zirkonyum mu Metal Destekli Porselen mi? Farkları Nelerdir",
    excerpt:
      "Zirkonyum ve metal destekli porselen kaplamaların estetik, dayanıklılık ve diş eti uyumu açısından farkları; hangisinin hangi dişte tercih edildiği.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "5 dk",
    category: "Protez",
    serviceSlug: "protez-zirkonyum",
    content: `
Kısa cevap: Ön dişlerde metal yansıması istemeyenler için zirkonyum genellikle daha estetik bir seçenektir. Metal destekli porselen de uzun süredir kullanılan dayanıklı bir yöntemdir, ancak zamanla diş eti kenarında metal görünebilir. Uygun malzeme dişin yerine ve kapanışa göre seçilir.

Kaplama (kron) yaptıracak hastaların en sık sorduğu sorulardan biri, zirkonyum ile metal destekli porselen arasındaki farktır. İkisinde de dişin üzeri tamamen kaplanır; fark alt yapının malzemesindedir.

## Metal destekli porselen

Alt yapı metal alaşımdır, üzerine porselen pişirilir. Uzun yıllardır kullanılan, dayanıklı bir yöntemdir. Ancak metal ışığı geçirmediği için görünüm daha opak olabilir ve diş eti zamanla çekildiğinde kaplamanın kenarında koyu bir çizgi görülebilir.

## Zirkonyum

Alt yapı beyaz renkli zirkonyum oksit seramiktir; metal içermez. Işığı kısmen geçirdiği için doğal dişe daha yakın görünür ve diş eti kenarında koyu çizgi oluşturmaz. Metal alerjisi olanlar için de bir seçenektir. Monolitik (tek parça) zirkonyum arka dişlerde yüksek dayanım sağlar.

## Karşılaştırma

- Estetik: Zirkonyum ışık geçirgenliği nedeniyle genellikle daha doğal görünür.
- Diş eti uyumu: Zirkonyumda kenarda metal görünümü oluşmaz.
- Dayanıklılık: Her ikisi de dayanıklıdır; arka dişlerde monolitik zirkonyum sık tercih edilir.
- Alerji: Zirkonyum metal içermez.

## Hangisi seçilmeli?

Ön dişlerde estetik öncelikliyse zirkonyum veya [lamina veneer](/hizmetler/lamina-veneer) değerlendirilir. Seçim; dişin durumu, kapanış, diş sıkma alışkanlığı ve beklentiye göre muayenede yapılır. Ayrıntılar için [Zirkonyum Kaplama](/hizmetler/protez-zirkonyum) sayfamıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental Crowns",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10923-dental-crowns",
      },
    ],
    faqs: [
      {
        question: "Zirkonyum kaplama kararır mı?",
        answer:
          "Zirkonyum porselen yüzey leke tutmaya dirençlidir ve metal içermediği için kenarda koyu çizgi oluşturmaz. Diş eti sağlığı ve ağız hijyeni görünümün korunmasında önemlidir.",
      },
      {
        question: "Eski metal destekli kaplamalar zirkonyumla değiştirilebilir mi?",
        answer:
          "Evet. Eski kaplamalar çıkarılıp altındaki dişler kontrol edildikten sonra zirkonyum kaplama yapılabilir. Gerekirse önce çürük veya kanal tedavisi yapılır.",
      },
    ],
  },
  {
    slug: "dis-hassasiyeti-neden-olur",
    title: "Diş Hassasiyeti Neden Olur? Soğuk ve Sıcakta Diş Sızlaması",
    excerpt:
      "Soğuk, sıcak veya tatlıyla dişlerin sızlamasının nedenleri, evde dikkat edilmesi gerekenler ve diş hekimine ne zaman gidilmeli.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "5 dk",
    category: "Genel Diş Sağlığı",
    serviceSlug: "dis-dolgusu",
    content: `
Kısa cevap: Diş hassasiyetinin en sık nedenleri diş eti çekilmesi, mine aşınması, çürük ve çatlaktır. Yumuşak fırça ve hassasiyet macunu hafif vakalarda yardımcı olabilir. Ağrı tek dişteyse, uzun sürüyorsa veya kendiliğinden başlıyorsa muayene gerekir.

Diş hassasiyeti; soğuk, sıcak, tatlı veya ekşi bir şeyle temas edildiğinde dişte kısa süreli, keskin bir sızlama hissidir. Genellikle dişin iç tabakası olan dentinin açığa çıkmasıyla ilişkilidir.

## Sık nedenler

- Diş eti çekilmesi: Kök yüzeyi açığa çıkar ve kök yüzeyi minedeki gibi korunmaz.
- Mine aşınması: Sert fırçalama, asitli içecekler ve diş sıkma mineyi aşındırabilir.
- Çürük ve kırık dolgular: Hassasiyet tek bir dişte belirginse çürük veya çatlak düşünülmelidir.
- Beyazlatma sonrası: Geçici hassasiyet görülebilir; genellikle kısa sürede geçer.
- Diş taşı temizliği sonrası: Taşın altında kalan yüzeyler açığa çıkınca birkaç gün hassasiyet olabilir.

## Evde neler yapılabilir?

- Yumuşak kıllı fırça kullanın ve dişleri bastırmadan, dairesel hareketlerle fırçalayın.
- Hassasiyet karşıtı diş macunlarını düzenli kullanın.
- Asitli içecekleri pipetle için ve hemen ardından fırçalamak yerine su ile çalkalayın.
- Diş sıkıyorsanız [gece plağı](/hizmetler/gece-plagi-bruksizm) için hekiminize danışın.

## Ne zaman diş hekimine gidilmeli?

Hassasiyet tek bir dişte, uzun süreli veya giderek artıyorsa; uyaran kalktıktan sonra ağrı devam ediyorsa ya da kendiliğinden ağrı başladıysa çürük veya sinir iltihabı olabilir. Bu durumda muayene gerekir. Tedavi nedene göre [dolgu](/hizmetler/dis-dolgusu), flor uygulaması, diş eti tedavisi veya [kanal tedavisi](/hizmetler/kanal-tedavisi) olabilir.
    `.trim(),
    sources: [
      {
        title: "Sensitive Teeth: Causes, Treatment & Prevention",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/symptoms/10954-teeth-sensitivity",
      },
    ],
    faqs: [
      {
        question: "Diş hassasiyeti kendiliğinden geçer mi?",
        answer:
          "Beyazlatma veya diş taşı temizliği sonrası geçici hassasiyet genellikle kendiliğinden geçer. Uzun süren veya artan hassasiyet çürük, çatlak ya da diş eti çekilmesine bağlı olabileceği için muayene önerilir.",
      },
      {
        question: "Hassasiyet macunu işe yarar mı?",
        answer:
          "Düzenli kullanıldığında dentin kanallarını kapatarak birçok kişide hassasiyeti azaltabilir. Etki genellikle birkaç haftalık kullanımdan sonra belirginleşir.",
      },
    ],
  },
  {
    slug: "yirmilik-dis-cekimi-sonrasi",
    title: "Yirmilik Diş Çekimi Sonrası: Şişlik ve Beslenme",
    excerpt:
      "Gömülü yirmilik diş çekiminden sonra ilk 24 saat, şişlik ve ağrı yönetimi, ne yenir, ne zaman fırçalanır ve hangi belirtilerde hekime başvurulur.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Ağız Cerrahisi",
    serviceSlug: "agiz-dis-cene-cerrahisi",
    content: `
Kısa cevap: Yirmilik diş çekiminden sonra ağrı ve şişlik normaldir; genellikle ilk birkaç günden sonra azalır, tam iyileşme iki haftayı bulabilir. İlk 24 saat tükürmeyin, pipet kullanmayın, sigara içmeyin ve yumuşak, ılık gıdalar yiyin. Ağrı günler geçtikçe artıyorsa hekiminizi arayın.

## İlk 24 saat

- Isırmanız için verilen gazlı bezi 30–45 dakika sıkıca tutun.
- Tükürmeyin, ağzınızı çalkalamayın ve pipetle içmeyin; pıhtının yerinden oynaması iyileşmeyi geciktirebilir.
- İlk gün aralıklı olarak yanağın dışından soğuk uygulama yapın.
- Sigara içmeyin; sigara kuru soket riskini artırır.
- Anestezi geçene kadar sıcak yiyecek ve içeceklerden kaçının.

## Şişlik ve ağrı

Şişlik genellikle ikinci-üçüncü günde en belirgin hale gelir, sonra azalır. Hekiminizin önerdiği ağrı kesici ve varsa diğer ilaçları düzenli kullanın. Başınızı biraz yüksekte tutarak uyumak şişliği azaltmaya yardımcı olabilir.

## Beslenme

İlk günlerde ılık veya soğuk, yumuşak yiyecekler tercih edin: yoğurt, çorba (ılık), püre, muhallebi gibi. Çekim tarafıyla çiğnemeyin. Sert, çıtır ve baharatlı yiyeceklerden birkaç gün uzak durun.

## Ağız bakımı

Çekimden sonraki gün dişlerinizi fırçalayabilirsiniz; çekim bölgesine dokunmadan, nazikçe. Hekiminiz önerdiyse ertesi günden itibaren tuzlu ılık su veya gargarayla çok hafif çalkalama yapılabilir.

## Ne zaman hekime başvurmalı?

Kanama durmuyorsa, ağrı 3–4. günden sonra azalmak yerine artıyorsa, ateş, kötü koku veya tat, belirgin yutkunma veya ağız açma güçlüğü varsa hekiminize başvurun. Ayrıntılar için [Ağız, Diş ve Çene Cerrahisi](/hizmetler/agiz-dis-cene-cerrahisi) sayfamıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Wisdom tooth removal",
        publisher: "NHS",
        url: "https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/",
      },
    ],
    faqs: [
      {
        question: "Yirmilik diş çekimi sonrası şişlik kaç gün sürer?",
        answer:
          "Şişlik genellikle 2–3. günde en belirgin olur ve çoğu kişide bir hafta içinde belirgin şekilde azalır. Artan şişlik, ateş veya kötü koku varsa hekime başvurulmalıdır.",
      },
      {
        question: "Kuru soket nedir?",
        answer:
          "Çekim yerindeki kan pıhtısının erken kaybolmasıyla oluşan ağrılı bir durumdur. Genellikle 2–4. günde artan ağrı ile kendini gösterir. Sigara, pipet kullanımı ve sık çalkalama riski artırır.",
      },
    ],
  },
  {
    slug: "dis-eti-kanamasi-neden-olur",
    title: "Diş Eti Kanaması Neden Olur? Fırçalarken Kanayan Diş Etleri",
    excerpt:
      "Fırçalarken veya diş ipi kullanırken diş etlerinin kanamasının en sık nedenleri, diş taşının rolü, evde bakım ve tedavi seçenekleri.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "5 dk",
    category: "Genel Diş Sağlığı",
    content: `
Kısa cevap: En sık neden, diş eti kenarında biriken plağın yol açtığı iltihaptır. Fırçalamayı bırakmayın; yumuşak fırça ve ara yüz temizliğiyle devam edin. Kanama sürüyorsa diş taşı ve diş eti hastalığı açısından muayene gerekir.

Diş eti kanaması çoğunlukla diş etinde iltihap (gingivitis) olduğunu gösterir. Sık görülür ve erken dönemde genellikle geri döndürülebilir; ancak ihmal edildiğinde diş eti çekilmesine ve kemik kaybına (periodontitis) ilerleyebilir.

## En sık nedenler

- Bakteri plağı ve diş taşı: Diş eti kenarında biriken plak iltihaba yol açar; sertleşip diş taşına dönüşünce fırçayla temizlenemez.
- Yetersiz veya yanlış fırçalama: Ara yüzlerin temizlenmemesi en sık nedendir.
- Hormonal değişiklikler: Gebelik ve ergenlikte diş etleri daha hassas olabilir.
- Sigara: Kanamayı gizleyebilir ve diş eti hastalığını ilerletebilir.
- Bazı ilaçlar ve sistemik hastalıklar: Kan sulandırıcılar ve diyabet gibi durumlar etkileyebilir.

## Evde ne yapılmalı?

Kanıyor diye fırçalamayı bırakmayın; aksine nazik ama düzenli fırçalamaya devam edin. Günde iki kez yumuşak fırçayla fırçalayın, günde bir kez diş ipi veya ara yüz fırçası kullanın. İlk günlerde kanama artabilir, iltihap azaldıkça kanama da azalır.

## Tedavi

Diş taşı varsa profesyonel temizlik (diş taşı temizliği) gerekir. Daha ileri durumlarda diş eti cebi temizliği gibi diş eti tedavileri planlanır. Diş eti sağlığı; [gülüş tasarımı](/hizmetler/gulus-tasarimi), [zirkonyum](/hizmetler/protez-zirkonyum) ve [implant](/hizmetler/implant-tedavisi) gibi tedavilerden önce mutlaka sağlanmalıdır.

## Ne zaman acil?

Kendiliğinden ve durmayan kanama, diş etinde belirgin şişlik ve ağrı, apse veya sallanan dişler varsa vakit kaybetmeden muayene olun.
    `.trim(),
    sources: [
      {
        title: "Periodontal (Gum) Disease",
        publisher: "NIDCR",
        url: "https://www.nidcr.nih.gov/health-info/gum-disease",
      },
    ],
    faqs: [
      {
        question: "Diş eti kanaması kendiliğinden geçer mi?",
        answer:
          "Hafif diş eti iltihabı düzenli fırçalama ve diş ipi ile birkaç haftada gerileyebilir. Diş taşı varsa profesyonel temizlik gerekir; sürekli kanama muayene gerektirir.",
      },
      {
        question: "Diş taşı temizliği diş etine zarar verir mi?",
        answer:
          "Hayır. Temizlik sonrası birkaç gün hassasiyet olabilir; ancak diş taşının uzaklaştırılması diş eti iltihabının azalmasına yardımcı olur.",
      },
    ],
  },
  {
    slug: "agiz-kokusu-neden-olur",
    title: "Ağız Kokusu Neden Olur? Kalıcı Ağız Kokusuna Ne İyi Gelir",
    excerpt:
      "Ağız kokusunun ağız içi ve ağız dışı nedenleri, dil temizliği, diş eti hastalığının rolü ve kalıcı ağız kokusunda yapılması gerekenler.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "5 dk",
    category: "Genel Diş Sağlığı",
    content: `
Kısa cevap: Ağız kokusu çoğunlukla dil üzerindeki bakteri tabakası, diş eti hastalığı, çürük veya ağız kuruluğundan kaynaklanır. Dişleri, diş aralarını ve dili temizlemek ilk adımdır. Birkaç haftada geçmiyorsa diş hekimine başvurun.

Ağız kokusunun (halitozis) büyük çoğunluğu ağız içi kaynaklıdır. Bakterilerin ürettiği kükürtlü bileşikler kokunun ana nedenidir; bu yüzden çözüm çoğunlukla ağız içinden başlar.

## Ağız içi nedenler

- Dil sırtında biriken bakteri tabakası
- Diş eti iltihabı ve diş eti cepleri
- Çürük dişler, kırık dolgular ve temizlenemeyen eski kaplamalar
- Köprü veya protez altında biriken yiyecek artıkları
- Ağız kuruluğu: Tükürük azaldığında koku artar (uyku sonrası, az su içme, bazı ilaçlar)

## Ağız dışı nedenler

Sinüzit, bademcik taşları, reflü ve bazı sistemik hastalıklar da ağız kokusuna yol açabilir. Diş hekimi muayenesinde ağız içi neden bulunmazsa ilgili hekime yönlendirme yapılır.

## Ne iyi gelir?

- Günde iki kez fırçalama ve günde bir kez diş ipi veya ara yüz fırçası
- Dil temizleyici veya fırçayla dil sırtının nazikçe temizlenmesi
- Bol su içmek, şekersiz sakız
- Sigara ve alkolü azaltmak
- 6 ayda bir diş hekimi kontrolü ve gerekirse diş taşı temizliği

Gargaralar kokuyu geçici olarak maskeleyebilir; altta yatan neden tedavi edilmedikçe koku geri döner.

## Muayenede neler yapılır?

Diş eti sağlığı, çürükler, eski dolgu ve kaplamaların uyumu kontrol edilir. Gerekirse diş taşı temizliği, [dolgu](/hizmetler/dis-dolgusu) yenilemesi veya [kanal tedavisi](/hizmetler/kanal-tedavisi) planlanır.
    `.trim(),
    sources: [
      {
        title: "Bad breath",
        publisher: "NHS",
        url: "https://www.nhs.uk/symptoms/bad-breath/",
      },
    ],
    faqs: [
      {
        question: "Sabahları ağız kokusu normal mi?",
        answer:
          "Uyku sırasında tükürük azaldığı için sabah ağız kokusu sık görülür ve fırçalama ile geçer. Gün boyu süren koku başka bir nedene işaret edebilir.",
      },
      {
        question: "Ağız kokusu için gargara yeterli mi?",
        answer:
          "Gargara kokuyu geçici olarak azaltabilir ancak dil sırtındaki bakteri tabakası, diş eti iltihabı veya çürük gibi nedenler tedavi edilmeden kalıcı çözüm sağlamaz.",
      },
    ],
  },
  {
    slug: "bonding-nedir",
    title: "Bonding Nedir? Kompozit ile Diş Aralığı ve Kırık Düzeltme",
    excerpt:
      "Bonding (kompozit estetik) ile diş aralıkları, küçük kırıklar ve şekil bozukluklarının tek seansta düzeltilmesi; avantajları, sınırları ve bakım.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "4 dk",
    category: "Estetik Diş Hekimliği",
    serviceSlug: "gulus-tasarimi",
    content: `
Kısa cevap: Bonding, küçük kırık, aralık ve şekil bozukluklarının diş renginde kompozitle düzeltilmesidir; çoğu zaman tek seansta biter. Porselene göre daha kolay lekelenir ve genellikle 3–10 yıl içinde yenileme veya rötuş gerektirir.

Bonding, diş renginde kompozit dolgu maddesinin diş yüzeyine katman katman şekillendirilerek uygulanmasıdır. Küçük estetik sorunları çoğu zaman tek seansta ve diş aşındırmadan veya çok az aşındırarak düzeltmeyi amaçlar.

## Hangi durumlarda kullanılır?

- Ön dişlerdeki küçük aralıklar (diastema)
- Küçük kırık ve çentikler
- Hafif şekil ve boy farklılıkları
- Lokal renk değişiklikleri

## Avantajları

- Çoğu zaman tek seansta tamamlanır.
- Diş dokusundan aşındırma gerekmez veya çok azdır.
- Gerektiğinde onarılabilir veya yenilenebilir.

## Sınırları

Kompozit, porselen kadar leke tutmaya dirençli değildir; çay, kahve ve sigara kullanımında birkaç yılda bir parlatma veya yenileme gerekebilir. Büyük form değişiklikleri ve tüm gülüşü kapsayan düzenlemelerde [lamina veneer](/hizmetler/lamina-veneer) veya [zirkonyum](/hizmetler/protez-zirkonyum) daha uygun olabilir.

## Bakım

Normal fırçalama ve diş ipi yeterlidir. Tırnak yeme, kalem ısırma gibi alışkanlıklardan kaçınılmalıdır. Kontrol randevularında yüzey parlatılabilir.

Bonding, çoğu zaman [gülüş tasarımı](/hizmetler/gulus-tasarimi) planının en az müdahaleli seçeneklerinden biridir; sizin için uygun olup olmadığı muayenede belirlenir.
    `.trim(),
    sources: [
      {
        title: "Dental Bonding",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10922-dental-bonding",
      },
    ],
    faqs: [
      {
        question: "Bonding kaç yıl dayanır?",
        answer:
          "Süre; bölgeye, alışkanlıklara ve bakıma göre değişir. Renklenme veya küçük kırıklarda parlatma ya da onarımla yenilenebilir.",
      },
      {
        question: "Bonding mi lamina mı?",
        answer:
          "Küçük aralık ve kırıklarda bonding hızlı ve koruyucu bir seçenektir. Renk ve formun kapsamlı değiştirilmesi gerekiyorsa lamina veneer daha dayanıklı ve leke tutmaya dirençli bir alternatiftir.",
      },
    ],
  },
  {
    slug: "dis-tasi-temizligi-zararli-mi",
    title: "Diş Taşı Temizliği Zararlı mı? Ne Sıklıkla Yaptırılmalı",
    excerpt:
      "Diş taşı temizliğinin mineye zarar verip vermediği, temizlik sonrası hassasiyet ve kanama, ne sıklıkla yaptırılması gerektiği.",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "4 dk",
    category: "Genel Diş Sağlığı",
    content: `
Kısa cevap: Hayır, diş hekiminin yaptığı diş taşı temizliği doğru uygulandığında mineyi inceltmez. Sonrasında birkaç gün hassasiyet olabilir. Asıl zararlı olan, diş taşının kalması ve diş eti hastalığını ilerletmesidir. Sıklık kişiye göre belirlenir.

Diş taşı, diş yüzeyinde biriken bakteri plağının tükürükteki minerallerle sertleşmesiyle oluşur. Sertleştikten sonra fırçayla temizlenemez ve diş eti iltihabının en önemli nedenlerinden biridir.

## Temizlik mineye zarar verir mi?

Hayır. Diş taşı temizliği ultrasonik aletler ve el aletleriyle taşın dişten ayrılmasıdır; sağlam mineyi aşındırmaz. Temizlik sonrası yapılan parlatma yüzeyi pürüzsüzleştirerek plak birikimini azaltmaya yardımcı olur.

## Neden sonrasında aralık varmış gibi gelir?

Taş, dişler arasındaki boşlukları doldurmuş olabilir. Taş alındığında aslında var olan aralıklar hissedilir. Diş eti iltihabı azaldıkça diş etleri sıkılaşır.

## Hassasiyet ve kanama

Temizlik sonrası birkaç gün sıcak-soğuk hassasiyeti ve hafif kanama görülebilir. Genellikle kısa sürede geçer. Hassasiyet macunu bu dönemde rahatlatabilir.

## Ne sıklıkla yaptırılmalı?

Çoğu kişi için 6 ayda bir kontrol ve gerektiğinde temizlik yeterlidir. Diş taşı birikimi hızlı olanlarda, sigara kullananlarda veya diş eti hastalığı geçirenlerde daha sık kontrol önerilebilir.

Diş taşı temizliği; [gülüş tasarımı](/hizmetler/gulus-tasarimi), [beyazlatma](/hizmetler/dis-beyazlatma) ve [implant](/hizmetler/implant-tedavisi) gibi tedavilerden önce de genellikle ilk adımdır.
    `.trim(),
    sources: [
      {
        title: "Periodontal (Gum) Disease",
        publisher: "NIDCR",
        url: "https://www.nidcr.nih.gov/health-info/gum-disease",
      },
      {
        title: "Dental treatments",
        publisher: "NHS",
        url: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/",
      },
    ],
    faqs: [
      {
        question: "Diş taşı temizliği ağrılı mı?",
        answer:
          "Çoğu kişi için ağrısızdır; hassas diş etlerinde hafif rahatsızlık hissedilebilir. Gerekirse lokal anestezi uygulanabilir.",
      },
      {
        question: "Diş taşı temizliği dişleri beyazlatır mı?",
        answer:
          "Taş ve yüzeysel lekeleri temizlediği için dişler daha açık görünebilir; ancak dişin kendi rengini değiştirmez. Renk açmak için beyazlatma gerekir.",
      },
    ],
  },
  {
    slug: "invisalign-nedir-seffaf-plak-markalari",
    title: "Invisalign Nedir? Şeffaf Plak Markaları ve Farkları",
    excerpt:
      "Invisalign ve diğer şeffaf plak (clear aligner) sistemleri nasıl çalışır, aralarındaki farklar nelerdir, kimler için uygundur ve tedavi kaç ay sürer?",
    date: "2026-10-29",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Ortodonti",
    serviceSlug: "seffaf-plak-tedavisi",
    whatsappMessage: "Merhaba, şeffaf plak tedavisi hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Invisalign bir şeffaf plak markasıdır; tedavinin genel adı şeffaf plaktır. Farklı markalar aynı prensiple çalışır: dişler, sırayla değiştirilen kişiye özel plaklarla hareket ettirilir. Sonuçta vaka seçimi, planlama ve plağın günde yaklaşık 22 saat takılması belirleyicidir.

Invisalign, şeffaf plak (clear aligner) ile diş hizalama yönteminin en bilinen markalarından biridir. Yöntemin genel adı şeffaf plak tedavisidir; farklı firmaların benzer prensiple çalışan sistemleri bulunur.

## Şeffaf plak nasıl çalışır?

Ağız içi tarama veya ölçü ile dişlerin üç boyutlu modeli çıkarılır. Dişlerin hedef konuma kadar hareketi bilgisayarda aşama aşama planlanır ve her aşama için kişiye özel şeffaf bir plak üretilir. Plaklar genellikle 1–2 haftada bir değiştirilir; her plak dişleri küçük bir miktar hareket ettirir.

## Bilinen şeffaf plak sistemleri

- Invisalign: Şeffaf plak yöntemini yaygınlaştıran, uzun süredir kullanılan sistem.
- ClearCorrect: Benzer prensiple çalışan bir başka uluslararası sistem.
- Spark: Farklı bir plak malzemesi kullanan şeffaf plak sistemi.
- Yerli ve laboratuvar üretimi sistemler: Dijital planlama ile üretilen farklı plak seçenekleri de bulunur.

Sistemler malzeme, planlama yazılımı ve üretim süreci açısından farklılık gösterebilir. Markalar arasında genel bir üstünlük sıralaması yapmak doğru değildir; uygun seçenek vakanın ihtiyacına ve hekimin planına göre belirlenir.

> Hangi marka olursa olsun, sonucun en önemli belirleyicilerinden biri plakların günde 20–22 saat takılmasıdır.

## Kimler için uygun?

Hafif ve orta düzey çapraşıklık, diş aralıkları, bazı kapanış bozuklukları ve önceki tel tedavisinden sonra oluşan kaymalar için uygun olabilir. İskeletsel çene uyumsuzluklarında veya karmaşık diş hareketlerinde sabit braketler ya da kombine tedaviler önerilebilir.

## Kaç ay sürer?

Hafif vakalarda birkaç ay, kapsamlı vakalarda 1–2 yıl sürebilir. Dijital planlama ile tahmini süre tedaviden önce görülebilir.

## Şeffaf plak mı tel mi?

Şeffaf plak estetik ve çıkarılabilirdir; yemek sırasında çıkarıldığı için beslenme kısıtlaması azdır. Ancak takma disiplini gerektirir. Sabit braketler ise hasta uyumundan bağımsız çalışır ve karmaşık hareketlerde daha fazla kontrol sağlayabilir. Ayrıntılı karşılaştırma için [Şeffaf Plak mı Tel mi?](/blog/seffaf-plak-mi-tel-mi) yazımıza bakabilirsiniz.

## Tedavi sonrası

Dişlerin eski konumuna dönmemesi için pekiştirme plağı (retainer) kullanılır. Kullanım süresi hekim tarafından belirlenir.

Ayrıntılar için [Şeffaf Plak Tedavisi](/hizmetler/seffaf-plak-tedavisi) ve [Ortodonti](/hizmetler/ortodonti) sayfalarımıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Clear Aligners",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/clear-aligners",
      },
      {
        title: "Braces vs. Clear Aligners",
        publisher: "American Association of Orthodontists",
        url: "https://aaoinfo.org/whats-trending/braces-vs-clear-aligners/",
      },
    ],
    faqs: [
      {
        question: "Invisalign ile diğer şeffaf plaklar arasındaki fark nedir?",
        answer:
          "Sistemler plak malzemesi, planlama yazılımı ve üretim süreci açısından farklılık gösterebilir. Hepsi benzer prensiple çalışır; uygun sistem vakaya göre hekim tarafından belirlenir.",
      },
      {
        question: "Şeffaf plak günde kaç saat takılmalı?",
        answer:
          "Genellikle günde 20–22 saat takılması önerilir. Yemek yerken ve su dışındaki içecekleri içerken çıkarılır.",
      },
      {
        question: "Şeffaf plak tedavisi ağrılı mı?",
        answer:
          "Yeni plağa geçişte birkaç gün baskı hissi olabilir; genellikle kısa sürede azalır.",
      },
    ],
  },
  {
    slug: "implant-fiyatlari-neye-gore-degisir",
    title: "İmplant Fiyatları Neye Göre Değişir? Maliyeti Belirleyen 8 Etken",
    excerpt:
      "İmplant fiyatını belirleyen etkenler: implant sayısı, marka, kemik grefti, üst yapı malzemesi ve geçici diş. Teklifleri doğru karşılaştırmak için kontrol listesi.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "8 dk",
    category: "İmplant",
    serviceSlug: "implant-tedavisi",
    whatsappMessage: "Merhaba, implant tedavisi için ön muayene ve tedavi planı almak istiyorum.",
    content: `
Kısa cevap: İmplant fiyatı tek bir rakam değildir. Toplam maliyeti; kaç implant gerektiği, kullanılan implant sistemi, kemik grefti veya sinüs lifting ihtiyacı, üzerine yapılacak dişin malzemesi ve tedavi süresince geçici diş kullanılıp kullanılmayacağı belirler. Bu yüzden doğru fiyat ancak muayene ve görüntüleme sonrası hazırlanan yazılı planla netleşir.

İnternette gördüğünüz “implant fiyatı” rakamları çoğu zaman yalnızca vidanın kendisini kapsar. Oysa hastanın ödediği toplam tutar; cerrahi işlem, ara parça (abutment), üst yapı (kron) ve gerekiyorsa ek işlemlerden oluşur. Aşağıda maliyeti etkileyen başlıca etkenleri ve teklifleri karşılaştırırken sormanız gereken soruları bulabilirsiniz.

## İmplant fiyatını hangi etkenler belirler?

1. **İmplant sayısı:** Tek eksik diş ile tüm çenenin yenilenmesi aynı planla yapılmaz. Dişsiz çenede çoğu zaman her eksik diş için ayrı implant gerekmez; [All-on-4](/hizmetler/all-on-4-implant) veya [All-on-6](/hizmetler/all-on-6-implant) gibi planlarla daha az implant üzerine sabit diş yapılabilir.
2. **İmplant sistemi (marka):** Sistemler yüzey teknolojisi, parça çeşitliliği, klinik çalışma geçmişi ve yedek parça erişimi açısından farklılık gösterir. Kliniğimizde kullandığımız sistemleri [İmplant Markaları](/blog/implant-markalari-arasindaki-fark) yazımızda anlattık.
3. **Kemik durumu:** Kemik hacmi yetersizse [kemik grefti veya sinüs lifting](/hizmetler/kemik-grefti-sinus-lifting) gerekebilir. Bu, hem süreyi hem maliyeti etkiler.
4. **Diş çekimi:** İmplant yapılacak bölgede çekilmesi gereken diş varsa bu işlem plana eklenir.
5. **Üst yapı malzemesi:** İmplantın üzerine yapılan diş zirkonyum veya metal destekli porselen olabilir. Ön bölgede estetik beklenti daha yüksek olduğu için genellikle [zirkonyum](/hizmetler/protez-zirkonyum) tercih edilir.
6. **Ara parça (abutment) tipi:** Hazır veya kişiye özel üretilen ara parçalar arasında fark vardır.
7. **Geçici diş:** İyileşme döneminde ön bölgede estetik geçici diş isteniyorsa bu da plana dahil edilir.
8. **Görüntüleme:** Planlama için panoramik röntgen yeterli olmayabilir. Gerektiğinde görüntüleme merkezinde tomografi çekilir; bu ücret ayrıca değerlendirilir.

## Ucuz implant teklifinde neye dikkat etmeli?

Düşük bir rakam ilk bakışta cazip görünebilir; ancak teklifin neyi kapsadığını öğrenmeden karşılaştırma yapmak yanıltıcı olur. Teklif alırken şu soruları sorun:

- Fiyata yalnızca implant mı, yoksa ara parça ve üst diş de dahil mi?
- Hangi implant sistemi kullanılacak, yedek parça ileride bulunabilir mi?
- Kemik grefti veya sinüs lifting gerekirse plan nasıl değişir?
- İyileşme döneminde geçici diş verilecek mi?
- Kontrol randevuları ve olası düzeltmeler planın içinde mi?

> Bu yazı genel bilgilendirme amaçlıdır. Size uygun tedavi ve maliyet, ancak hekim muayenesi ve görüntüleme sonrası belirlenebilir.

## İmplant mı köprü mü daha ekonomik?

Köprünün başlangıç maliyeti çoğu zaman daha düşük görünür; ancak köprü için sağlam komşu dişlerin küçültülmesi gerekir. Komşu dişler sağlamsa implant bu dişleri korur. İki seçeneği ayrıntılı olarak [İmplant mı Köprü mü?](/blog/implant-mi-kopru-mu) yazımızda karşılaştırdık.

## Taksit ve ödeme planı mümkün mü?

Güncel ödeme seçenekleri için [Fiyatlar](/fiyatlar) sayfamıza bakabilir veya bizi arayabilirsiniz.

## Dentakim'de fiyat nasıl belirlenir?

1. Muayenede ağız içi incelenir, röntgen çekilir ve beklentileriniz dinlenir.
2. Gerekirse görüntüleme merkezinde tomografi istenir.
3. Kaç implant gerektiği, kullanılacak sistem, ek işlemler ve üst yapı malzemesi yazılı plana dökülür.
4. Plan; seans sayısı, bekleme süreleri ve toplam maliyetle birlikte size verilir. Karar vermeden önce soru sormanız için zaman tanınır.

Ön muayene randevusu için telefonla arayabilir ya da WhatsApp'tan yazabilirsiniz. Süreci [İmplant Tedavisi](/hizmetler/implant-tedavisi) sayfamızda adım adım anlattık.
    `.trim(),
    sources: [
      {
        title: "Dental implants explained",
        publisher: "European Federation of Periodontology",
        url: "https://www.efp.org/for-patients/dental-implants/dental-implants-explained/",
      },
      {
        title: "Dental Implants",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10903-dental-implants",
      },
    ],
    faqs: [
      {
        question: "İmplant fiyatına üstteki diş dahil mi?",
        answer:
          "Kliniğe göre değişir. Bazı teklifler yalnızca implant vidasını kapsar. Teklif alırken ara parça (abutment) ve üst diş (kron) dahil olup olmadığını mutlaka sorun.",
      },
      {
        question: "İmplant markası fiyatı neden etkiler?",
        answer:
          "Sistemler yüzey teknolojisi, parça çeşitliliği, klinik çalışma geçmişi ve yedek parça erişimi bakımından farklıdır. Uygun sistem; kemik durumu ve tedavi planına göre hekim tarafından önerilir.",
      },
      {
        question: "İnternetten implant fiyatı öğrenebilir miyim?",
        answer:
          "Genel bilgi alabilirsiniz; ancak kesin maliyet için muayene ve görüntüleme gerekir. Kemik durumu, implant sayısı ve ek işlemler kişiden kişiye değişir.",
      },
    ],
  },
  {
    slug: "zirkonyum-kaplama-fiyati-neye-gore-degisir",
    title: "Zirkonyum Kaplama Fiyatı Neye Göre Değişir? Diş Sayısı ve Malzeme",
    excerpt:
      "Zirkonyum kaplama maliyetini etkileyen etkenler: kaç diş kaplanacağı, zirkonyum türü, kanal veya dolgu ihtiyacı ve laboratuvar işçiliği.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    category: "Protez",
    serviceSlug: "protez-zirkonyum",
    whatsappMessage: "Merhaba, zirkonyum kaplama için muayene ve tedavi planı almak istiyorum.",
    content: `
Kısa cevap: Zirkonyum kaplama fiyatı; kaplanacak diş sayısına, zirkonyumun türüne (tek katman veya porselen kaplı), dişlerin kaplamadan önce kanal veya dolgu ihtiyacına, diş eti düzenlemesi gerekip gerekmediğine ve laboratuvar işçiliğine göre değişir. Diş başına verilen rakam tek başına karar vermek için yeterli değildir; toplam plan önemlidir.

Zirkonyum, metal içermediği için ışığı doğal dişe yakın geçirir ve diş eti kenarında koyu çizgi oluşturmaz. Bu nedenle özellikle ön dişlerde ve [gülüş tasarımı](/hizmetler/gulus-tasarimi) vakalarında sık tercih edilir. Ancak her kaplama planı aynı değildir.

## Zirkonyum kaplama maliyetini neler belirler?

- **Diş sayısı:** Yalnızca bir kırık dişin kaplanması ile tüm gülüş hattının yenilenmesi farklı planlardır. Gülüşte görünen diş sayısı kişiden kişiye değişir; genellikle 6 ile 10 diş arasında planlanır.
- **Zirkonyum türü:** Tek parça (monolitik) zirkonyum daha dayanıklıdır; üzerine porselen katmanlanan zirkonyum ön dişlerde daha canlı bir görünüm sağlayabilir.
- **Ön hazırlık:** Kaplanacak dişte çürük, eski dolgu veya kanal tedavisi ihtiyacı varsa önce bunlar tamamlanır.
- **Diş eti düzenlemesi:** Gülüşte diş eti seviyeleri dengesizse kaplamadan önce küçük bir düzenleme gerekebilir.
- **Dijital tasarım ve prova:** Gülüş tasarımında kalıcı kaplamadan önce yapılan prova, sonucu önceden görmenizi sağlar.
- **Laboratuvar işçiliği:** Renk geçişleri ve yüzey dokusu, dişin doğal görünmesinde belirleyicidir.

## Zirkonyum mu, lamina mı, porselen mi?

Dişleriniz sağlam ve yalnızca renk ya da form değişikliği istiyorsanız [lamina](/hizmetler/lamina-veneer) daha az aşındırma ile uygulanabilir. Dişlerde büyük dolgular, kırıklar veya kanal tedavisi varsa zirkonyum daha uygun olabilir. Ayrıntılı karşılaştırma için [Lamina mı Zirkonyum mu?](/blog/lamina-mi-zirkonyum-mu) ve [Zirkonyum mu Porselen mi?](/blog/zirkonyum-mu-porselen-mi) yazılarımıza bakabilirsiniz.

## Zirkonyum kaplama kaç seansta biter?

Çoğu vakada süreç 1–2 hafta içinde tamamlanır: muayene ve planlama, dişlerin hazırlanması ve ölçü, prova ve yapıştırma. Ayrıntılı takvim için [Zirkonyum Kaplama Kaç Gün Sürer?](/blog/zirkonyum-kaplama-kac-gun-surer) yazımızı okuyabilirsiniz.

> Bu yazı genel bilgilendirme amaçlıdır. Size uygun malzeme ve maliyet muayene sonrası belirlenir.

## Teklif alırken nelere dikkat etmeli?

- Kaç diş kaplanacak ve neden?
- Kaplama öncesi dolgu, kanal veya diş eti işlemi gerekiyor mu?
- Kalıcı kaplamadan önce prova yapılacak mı?
- Hangi zirkonyum türü kullanılacak?
- Yapıştırma sonrası kontrol randevuları plana dahil mi?

## Dentakim'de süreç nasıl işler?

Muayenede dişleriniz, diş etiniz ve kapanışınız değerlendirilir; beklentilerinizi fotoğraflar üzerinden konuşuruz. Ardından kaç diş kaplanacağı, malzeme seçimi ve toplam maliyet yazılı olarak paylaşılır. Rengi ve formu kalıcı işleme geçmeden önce birlikte karar veririz. Detaylar için [Zirkonyum Kaplama](/hizmetler/protez-zirkonyum) sayfamıza göz atabilir, [Fiyatlar](/fiyatlar) sayfamızdan fiyatı etkileyen etkenleri inceleyebilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental Crowns",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10923-dental-crowns",
      },
    ],
    faqs: [
      {
        question: "Zirkonyum kaplama için dişler çok kesilir mi?",
        answer:
          "Kaplama için dişin yüzeyinden belirli bir miktar aşındırma gerekir. Miktar; dişin durumu, renk değişikliği ihtiyacı ve seçilen malzemeye göre değişir. Sağlam dişlerde daha az aşındırma gerektiren lamina bir seçenek olabilir.",
      },
      {
        question: "Zirkonyum kaplamanın rengi sonradan değişir mi?",
        answer:
          "Zirkonyum ve porselen yüzeyler çay, kahve gibi içeceklerden doğal dişe göre çok daha az etkilenir. Ancak kaplamanın çevresindeki doğal dişler ve diş eti zamanla değişebilir.",
      },
    ],
  },
  {
    slug: "gulus-tasarimi-fiyati-neye-gore-degisir",
    title: "Gülüş Tasarımı ve Hollywood Smile Fiyatı Neye Göre Değişir?",
    excerpt:
      "Gülüş tasarımı maliyetini belirleyen etkenler: diş sayısı, lamina veya zirkonyum seçimi, beyazlatma, diş eti düzenlemesi ve dijital prova.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    category: "Gülüş Tasarımı",
    serviceSlug: "gulus-tasarimi",
    whatsappMessage: "Merhaba, gülüş tasarımı için ön görüşme ve dijital planlama hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Gülüş tasarımı tek bir işlem değil, kişiye özel bir plandır. Fiyatı; kaç dişe işlem yapılacağı, lamina mı zirkonyum mu kullanılacağı, beyazlatma veya diş eti düzenlemesi gerekip gerekmediği ve dijital tasarım ile prova aşamalarına göre değişir. Bazı hastalarda yalnızca beyazlatma ve küçük bonding düzeltmeleri yeterli olurken bazılarında tüm gülüş hattı yeniden planlanır.

“Hollywood Smile” ifadesi genellikle gülüşte görünen tüm dişlerin lamina veya zirkonyum ile yenilendiği kapsamlı planlar için kullanılır. Ancak doğal ve yüzle uyumlu bir sonuç için her vaka ayrı değerlendirilir; herkes için aynı beyazlık ve aynı form uygun değildir.

## Gülüş tasarımı fiyatını hangi etkenler belirler?

- **İşlem yapılacak diş sayısı:** Gülüşte görünen dişler kişiden kişiye değişir. Bazı hastalarda 6, bazılarında 10 veya daha fazla diş planlanır.
- **Malzeme seçimi:** [Lamina](/hizmetler/lamina-veneer) ince porselen yapraklardır ve sağlam dişlerde tercih edilir. Büyük dolgulu veya kırık dişlerde [zirkonyum](/hizmetler/protez-zirkonyum) daha uygun olabilir. Aynı gülüşte iki malzeme birlikte kullanılabilir.
- **Ön hazırlık:** Çürük, diş eti iltihabı veya eski dolgular varsa önce bunlar tedavi edilir.
- **Diş eti düzenlemesi:** Gülerken diş etinin fazla görünmesi veya seviyelerin dengesiz olması gülüş tasarımını etkiler.
- **Beyazlatma:** Kaplama yapılmayacak dişlerin renginin yeni dişlerle uyumlu olması için önce [beyazlatma](/hizmetler/dis-beyazlatma) önerilebilir.
- **Dijital tasarım ve prova:** Kalıcı işlemden önce yeni gülüşünüzü ağız içinde denemeniz, sonucu birlikte kararlaştırmanızı sağlar.
- **Ortodontik hazırlık:** Çapraşıklık belirginse önce [şeffaf plak](/hizmetler/seffaf-plak-tedavisi) ile dişleri hizalamak daha az aşındırma ile daha iyi sonuç verebilir.

## Daha az işlemle aynı etki mümkün mü?

Evet, bazı vakalarda. Dişleriniz sağlam ve yalnızca renk sorunu varsa beyazlatma yeterli olabilir. Küçük kırıklar ve aralıklar için [bonding](/blog/bonding-nedir) uygulanabilir. Gülüş tasarımında amaç, mümkün olan en az müdahale ile hedeflenen görünüme ulaşmaktır.

> Bu yazı genel bilgilendirme amaçlıdır. Her gülüş tasarımı planı muayene sonrası kişiye özel hazırlanır.

## Gülüş tasarımı ne kadar sürer?

Hazırlık gerektirmeyen vakalarda süreç genellikle 1–2 hafta içinde tamamlanır. Ortodontik hazırlık, implant veya diş eti tedavisi gerekiyorsa süre uzar. Aşamaları [Gülüş Tasarımı Nasıl Yapılır?](/blog/gulus-tasarimi-nasil-yapilir) yazımızda anlattık.

## Dentakim'de gülüş tasarımı nasıl planlanır?

1. Muayene, röntgen ve yüz-gülüş fotoğrafları alınır.
2. Beklentileriniz konuşulur; yüz hatlarınız, dudak çizginiz ve ten renginize uygun seçenekler değerlendirilir.
3. Dijital tasarım hazırlanır ve ağız içinde prova yapılır.
4. Diş sayısı, malzeme, seans takvimi ve toplam maliyet yazılı plana dökülür.
5. Renk ve form, kalıcı işleme geçmeden önce birlikte onaylanır.

Ön görüşme için bizi arayabilir veya WhatsApp'tan yazabilirsiniz. Ayrıntılar [Gülüş Tasarımı](/hizmetler/gulus-tasarimi) sayfamızda.
    `.trim(),
    sources: [
      {
        title: "Cosmetic Dentistry",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23914-cosmetic-dentistry",
      },
      {
        title: "Dental Veneers",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers",
      },
    ],
    faqs: [
      {
        question: "Hollywood Smile ile gülüş tasarımı aynı şey mi?",
        answer:
          "Gülüş tasarımı genel planlama sürecinin adıdır. Hollywood Smile ise genellikle gülüşte görünen tüm dişlerin lamina veya zirkonyum ile yenilendiği kapsamlı planlar için kullanılan bir ifadedir.",
      },
      {
        question: "Gülüş tasarımı için kaç diş yapılması gerekir?",
        answer:
          "Gülüşte görünen diş sayısına ve beklentiye göre değişir. Bazı hastalarda 6 ön diş yeterli olurken, geniş gülen kişilerde 8–10 diş planlanabilir. Karar muayene ve fotoğraf analizinden sonra verilir.",
      },
      {
        question: "Sonucu önceden görebilir miyim?",
        answer:
          "Evet. Dijital tasarım ve ağız içi prova ile yeni gülüşünüzü kalıcı işlemden önce deneyebilir, renk ve form üzerinde birlikte karar verebilirsiniz.",
      },
    ],
  },
  {
    slug: "implant-agrili-mi",
    title: "İmplant Ağrılı mı? İşlem Sırasında ve Sonrasında Neler Hissedilir",
    excerpt:
      "İmplant işlemi lokal anestezi altında yapılır. İşlem sırasında ve sonraki günlerde ne hissedilir, şişlik ne kadar sürer, ağrıyı azaltmak için neler yapılır?",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "İmplant",
    serviceSlug: "implant-tedavisi",
    whatsappMessage: "Merhaba, implant tedavisi hakkında bilgi almak ve muayene randevusu oluşturmak istiyorum.",
    content: `
Kısa cevap: İmplant işlemi lokal anestezi altında yapılır; işlem sırasında ağrı hissedilmez, yalnızca baskı ve titreşim hissi olabilir. Anestezi geçtikten sonra ilk 2–3 gün hafif ağrı ve şişlik görülebilir; bu genellikle hekimin önerdiği ağrı kesicilerle kontrol altına alınır ve birkaç gün içinde azalır.

Ağrı korkusu, implant tedavisinin ertelenmesinin yaygın nedenlerinden biridir. Hissedilenler; implant sayısına, kemik grefti yapılıp yapılmadığına ve kişinin ağrı eşiğine göre değişir.

## İşlem sırasında ne hissedilir?

- Lokal anestezi bölgeyi tamamen uyuşturur; kesi ve yerleştirme sırasında ağrı hissedilmez.
- Kemik hazırlanırken baskı ve titreşim hissi olabilir.
- Tek implant için işlem süresi genellikle 30–60 dakika arasındadır; birden fazla implant veya ek işlemlerde süre uzar.
- Kaygısı yüksek hastalarda işlem öncesi bu durum hekimle konuşulmalıdır.

## İşlemden sonra ne beklemeli?

1. **İlk gün:** Anestezi 2–4 saat içinde geçer. Hafif sızlama ve az miktarda kanama normaldir.
2. **2.–3. gün:** Şişlik genellikle bu günlerde en belirgin halini alır, ardından azalır.
3. **1 hafta:** Dikişler alınır veya kendiliğinden erir; çoğu hasta normal yaşamına dönmüş olur.

## Ağrıyı ve şişliği azaltmak için ne yapılmalı?

- İlk 24 saat yanağa aralıklı soğuk uygulama yapın.
- Hekiminizin önerdiği ilaçları düzenli kullanın.
- İlk gün sıcak, sert ve baharatlı yiyeceklerden kaçının; ılık ve yumuşak gıdalar tercih edin.
- İşlem bölgesini çiğneme için kullanmayın.
- Sigara iyileşmeyi yavaşlatır; bu dönemde bırakmanız önerilir.

Ayrıntılı bakım önerileri için [İmplant Sonrası Bakım](/blog/implant-sonrasi-bakim) yazımıza bakabilirsiniz.

> Ağrı birkaç gün içinde azalmak yerine artıyorsa, şişlik 4–5 günden sonra büyüyorsa, ateş veya kötü koku varsa vakit kaybetmeden kliniğinizi arayın.

## Kemik grefti veya sinüs lifting yapılırsa?

Ek cerrahi işlem yapılan vakalarda şişlik ve hassasiyet biraz daha belirgin olabilir. Sinüs lifting sonrası burun sümkürmekten ve ağır egzersizden bir süre kaçınmak gerekir. Bu işlemler hakkında bilgiyi [Sinüs Lifting Nedir?](/blog/sinus-lifting-nedir) yazımızda bulabilirsiniz.

## Dentakim'de implant süreci

Muayenede kemik durumunuz değerlendirilir, gerekirse görüntüleme merkezinde tomografi istenir. İşlem öncesi neler hissedeceğinizi, kaç seans süreceğini ve iyileşme döneminde yapmanız gerekenleri ayrıntılı olarak anlatırız. Tüm aşamalar için [İmplant Tedavisi](/hizmetler/implant-tedavisi) sayfamıza bakabilir, sorularınız için bizi arayabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental Implants",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10903-dental-implants",
      },
      {
        title: "Dental Implants",
        publisher: "Leeds Teaching Hospitals NHS Trust",
        url: "https://www.leedsth.nhs.uk/patients/resources/dental-implants/",
      },
    ],
    faqs: [
      {
        question: "İmplant mı diş çekimi mi daha ağrılı?",
        answer:
          "Kişiden kişiye değişir. Basit bir tek implant işlemi sonrası hissedilen rahatsızlık, birçok hastada zor bir diş çekimine benzer veya daha azdır. Kemik grefti gibi ek işlemler hassasiyeti artırabilir.",
      },
      {
        question: "İmplanttan sonra işe gidebilir miyim?",
        answer:
          "Tek veya birkaç implant sonrası çoğu hasta ertesi gün işine dönebilir. Kapsamlı cerrahi işlemlerden sonra 1–2 gün dinlenmek önerilebilir.",
      },
      {
        question: "İmplant sonrası şişlik ne kadar sürer?",
        answer:
          "Şişlik genellikle 2.–3. günde en belirgin halini alır ve ardından azalır. Bir hafta içinde büyük ölçüde geçer.",
      },
    ],
  },
  {
    slug: "tek-gunde-implant-mumkun-mu",
    title: "Tek Günde İmplant Mümkün mü? Hemen Yükleme Kimlere Uygun",
    excerpt:
      "Aynı gün implant ve geçici diş (hemen yükleme) hangi koşullarda yapılabilir? Avantajları, sınırları ve kalıcı dişin ne zaman takıldığı.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "7 dk",
    category: "İmplant",
    serviceSlug: "implant-tedavisi",
    whatsappMessage: "Merhaba, aynı gün geçici dişli implant için uygun olup olmadığımı öğrenmek istiyorum.",
    content: `
Kısa cevap: Uygun vakalarda implant yerleştirildiği gün veya birkaç gün içinde üzerine geçici sabit diş takılabilir. Buna “hemen yükleme” denir. Ancak kalıcı diş, implantın kemikle kaynaşmasından (genellikle birkaç ay) sonra yapılır. Yani “tek günde implant” ifadesi, tedavinin tamamının bir günde bittiği anlamına gelmez; hastanın o gün dişsiz kalmadan klinikten ayrılması anlamına gelir.

## Hemen yükleme nedir?

Klasik implant tedavisinde implant yerleştirildikten sonra kemikle kaynaşması için beklenir; bu sürede bölge dişsiz kalabilir veya hareketli geçici protez kullanılır. Hemen yüklemede ise implant yeterli sağlamlıkta yerleştirilebildiyse aynı gün veya 1–3 gün içinde üzerine geçici sabit diş takılır.

## Kimler için uygun olabilir?

- Kemik hacmi ve yoğunluğu yeterli olan hastalar
- İmplantın yerleştirme anında yeterli sabitlik (primer stabilite) kazandığı vakalar
- Diş sıkma alışkanlığı kontrol altında olan hastalar
- Kontrolsüz diyabet gibi iyileşmeyi etkileyen bir durumu olmayan hastalar
- Ön bölgede estetik nedenle dişsiz kalmak istemeyen hastalar

Dişsiz çenelerde [All-on-4](/hizmetler/all-on-4-implant) ve [All-on-6](/hizmetler/all-on-6-implant) planları, hemen yüklemenin en sık uygulandığı tedavilerdir.

## Hangi durumlarda beklemek gerekir?

- Kemik grefti veya sinüs lifting yapılması gerekiyorsa
- İmplant yeterli sabitlikle yerleştirilemediyse
- Çekim bölgesinde aktif enfeksiyon varsa
- Yoğun diş sıkma veya gıcırdatma varsa

Bu durumlarda beklemek, implantın başarısı için daha güvenli olabilir. Karar, işlem sırasında elde edilen ölçümlere göre hekim tarafından verilir.

> Hemen yükleme her hastaya uygulanamaz. Uygun olup olmadığınız muayene, görüntüleme ve işlem sırasındaki bulgulara göre belirlenir.

## Geçici dişle neye dikkat edilmeli?

Geçici diş estetik ve konuşma için takılır; implantlar henüz kemikle kaynaşmadığı için bu dönemde sert yiyecekleri ısırmamak gerekir. Hekiminiz genellikle ilk haftalarda yumuşak bir beslenme planı önerir.

## Kalıcı diş ne zaman takılır?

İmplantın kemikle kaynaşması genellikle alt çenede 2–4 ay, üst çenede 3–6 ay sürer. Bu süre sonunda ölçü alınır ve kalıcı diş yapılır. Tüm süreci [İmplant Ne Kadar Sürer?](/blog/implant-ne-kadar-surer) yazımızda anlattık.

## Dentakim'de nasıl planlanır?

Muayenede kemik durumunuz değerlendirilir; gerekirse görüntüleme merkezinde tomografi istenir. Hemen yükleme için uygun görünüyorsanız plan buna göre hazırlanır, ancak son karar işlem sırasında verilir. Detaylar için [İmplant Tedavisi](/hizmetler/implant-tedavisi) sayfamıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental implants explained",
        publisher: "European Federation of Periodontology",
        url: "https://www.efp.org/for-patients/dental-implants/dental-implants-explained/",
      },
      {
        title: "Implant Supported Dentures",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/24303-implant-supported-dentures",
      },
    ],
    faqs: [
      {
        question: "Tek günde implant ile kalıcı diş takılır mı?",
        answer:
          "Hayır. Aynı gün genellikle geçici sabit diş takılır. Kalıcı diş, implant kemikle kaynaştıktan sonra yapılır.",
      },
      {
        question: "Hemen yükleme implantın başarısını azaltır mı?",
        answer:
          "Doğru seçilmiş vakalarda hemen yükleme yaygın olarak uygulanan bir yöntemdir. Kemik ve implant sabitliği yeterli değilse beklemek daha güvenli olabilir; bu kararı hekim verir.",
      },
    ],
  },
  {
    slug: "implant-yas-siniri",
    title: "İmplant İçin Yaş Sınırı Var mı? 60, 70 ve 80 Yaşında İmplant",
    excerpt:
      "İmplant için üst yaş sınırı yoktur; belirleyici olan genel sağlık ve kemik durumudur. Gençlerde alt yaş sınırı ve ileri yaşta dikkat edilmesi gerekenler.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "İmplant",
    serviceSlug: "implant-tedavisi",
    whatsappMessage: "Merhaba, ileri yaşta implant yapılıp yapılamayacağını öğrenmek istiyorum.",
    content: `
Kısa cevap: İmplant için bir üst yaş sınırı yoktur. Belirleyici olan yaş değil; genel sağlık durumu, kullanılan ilaçlar, kemik hacmi ve ağız hijyenidir. Alt sınırda ise çene gelişiminin tamamlanması beklenir; bu genellikle 18 yaşından sonradır.

## Gençlerde implant ne zaman yapılabilir?

Çene kemiği büyümesini sürdürdüğü dönemde yerleştirilen implant, çevre dişlerle birlikte hareket etmez ve zamanla seviye farkı oluşabilir. Bu yüzden implant için çene gelişiminin tamamlanması beklenir. Bu dönemde eksik diş için geçici çözümler (yapıştırma köprü veya hareketli geçici diş) kullanılabilir.

## İleri yaşta implant yapılabilir mi?

Evet, genel sağlık ve kemik durumu uygunsa yapılabilir. İleri yaşta özellikle şu konular değerlendirilir:

- **Genel sağlık:** Kalp hastalığı, diyabet, tansiyon gibi durumlar kontrol altında olmalıdır.
- **Kullanılan ilaçlar:** Kan sulandırıcılar ve kemik erimesi (osteoporoz) ilaçları planlamayı etkileyebilir. Kullandığınız tüm ilaçları hekiminize mutlaka bildirin.
- **Kemik hacmi:** Uzun süre takma diş kullanan hastalarda kemik erimiş olabilir. Bu durumda [kemik grefti](/hizmetler/kemik-grefti-sinus-lifting) veya daha az implant gerektiren planlar düşünülür.
- **Bakım kolaylığı:** Temizliği kolay bir plan seçmek uzun vadede önemlidir.

## Takma dişi oynayan yaşlı hastalar için seçenekler

Hareketli protezi oynayan, yemek yerken veya konuşurken rahatsız olan hastalar için birkaç seçenek vardır:

- **İmplant destekli hareketli protez:** 2–4 implant üzerine takılıp çıkarılan, oynamayan protez.
- **Sabit diş:** [All-on-4](/hizmetler/all-on-4-implant), [All-on-6](/hizmetler/all-on-6-implant) veya [hibrit protez](/hizmetler/hibrit-protez) ile dişler sabitlenir.

Bu seçenekleri [Takma Dişten Sabit Dişe Geçiş](/blog/takma-disten-sabit-dise-gecis) yazımızda ayrıntılı anlattık.

> Yaş tek başına engel değildir; ancak her hasta ayrı değerlendirilir. Gerekirse hekiminiz doktorunuzdan görüş isteyebilir.

## Diyabet veya kalp hastalığı varsa?

Kontrol altındaki diyabet çoğu zaman implant için engel değildir. Kalp hastalığı veya kan sulandırıcı kullanımında, işlem planı ilgili hekiminizle birlikte yapılır. Daha fazla bilgi için [Şeker Hastaları İmplant Yaptırabilir mi?](/blog/seker-hastasi-implant-yaptirabilir-mi) yazımıza bakabilirsiniz.

## Dentakim'de değerlendirme

Muayenede genel sağlık geçmişiniz ve ilaçlarınız sorulur, kemik durumunuz incelenir. Size ve yaşam tarzınıza uygun, bakımı kolay bir plan birlikte belirlenir. Ayrıntılar [İmplant Tedavisi](/hizmetler/implant-tedavisi) sayfamızda.
    `.trim(),
    sources: [
      {
        title: "Dental Implants",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10903-dental-implants",
      },
      {
        title: "Dental Implants",
        publisher: "Leeds Teaching Hospitals NHS Trust",
        url: "https://www.leedsth.nhs.uk/patients/resources/dental-implants/",
      },
    ],
    faqs: [
      {
        question: "80 yaşında implant yaptırılır mı?",
        answer:
          "Genel sağlık durumu ve kemik yapısı uygunsa yaş tek başına engel değildir. Kullanılan ilaçlar ve sistemik hastalıklar muayenede ayrıntılı değerlendirilir.",
      },
      {
        question: "Kaç yaşından itibaren implant yapılabilir?",
        answer:
          "Çene gelişiminin tamamlanması beklenir; bu genellikle 18 yaşından sonradır. Kesin karar röntgen ve muayene ile verilir.",
      },
      {
        question: "Osteoporoz ilacı kullanıyorum, implant yaptırabilir miyim?",
        answer:
          "Bazı kemik erimesi ilaçları implant planlamasını etkileyebilir. Kullandığınız ilacı, süresini ve uygulama şeklini hekiminize bildirmeniz gerekir; karar buna göre verilir.",
      },
    ],
  },
  {
    slug: "seker-hastasi-implant-yaptirabilir-mi",
    title: "Şeker Hastaları İmplant Yaptırabilir mi? Diyabet ve Sigara",
    excerpt:
      "Kontrol altındaki diyabet çoğu zaman implant için engel değildir. Diyabet ve sigaranın implant iyileşmesine etkisi, tedavi öncesi ve sonrası dikkat edilecekler.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "İmplant",
    serviceSlug: "implant-tedavisi",
    whatsappMessage: "Merhaba, diyabetim var. İmplant için uygun olup olmadığımı öğrenmek istiyorum.",
    content: `
Kısa cevap: Kan şekeri kontrol altında olan diyabet hastalarına implant yapılabilir. Kontrolsüz diyabet ve yoğun sigara kullanımı ise iyileşmeyi yavaşlatır ve implantın kemikle kaynaşmama riskini artırır. Bu yüzden tedavi öncesi güncel kan değerleriniz ve alışkanlıklarınız değerlendirilir.

## Diyabet implantı nasıl etkiler?

Yüksek kan şekeri; yara iyileşmesini yavaşlatabilir, enfeksiyon riskini artırabilir ve diş eti hastalığına yatkınlığı yükseltir. Diş eti ve implant çevresi dokuların sağlığı, implantın uzun ömürlü olması için çok önemlidir.

## İmplant öncesi neler değerlendirilir?

- **Güncel HbA1c değeri:** Son 2–3 aylık ortalama kan şekerinizi gösterir. Değerin uygun aralıkta olup olmadığı hekiminizle birlikte değerlendirilir.
- **Kullanılan ilaçlar ve insülin:** İşlem günü öğün ve ilaç saatleri buna göre planlanır.
- **Diş eti sağlığı:** Aktif diş eti hastalığı varsa önce tedavi edilir.
- **Diğer hastalıklar:** Kalp, böbrek veya dolaşım sorunları varsa ilgili hekiminizin görüşü istenebilir.

> Kan şekeriniz düzensizse implantı ertelemek ve önce kontrol sağlamak daha güvenli olabilir. Bu karar hekiminizle birlikte verilir.

## Sigara implantı etkiler mi?

Evet. Sigara ağız içi dokulara giden kan akışını azaltır; iyileşmeyi yavaşlatır ve implant çevresinde kemik kaybı riskini artırır. İmplant planlıyorsanız:

- İşlemden önce ve iyileşme döneminde sigarayı mümkün olduğunca bırakın.
- Bırakamıyorsanız bunu hekiminize açıkça söyleyin; plan ve kontrol sıklığı buna göre ayarlanır.
- Ağız hijyenine ve düzenli kontrollere ekstra özen gösterin.

## İmplanttan sonra nelere dikkat etmeli?

1. Kan şekerinizi işlem sonrası günlerde daha sık ölçün.
2. Hekiminizin önerdiği ilaçları eksiksiz kullanın.
3. Yumuşak ve dengeli beslenin; öğün atlamayın.
4. İmplant çevresini her gün fırçalayın, ara yüz fırçası kullanın.
5. 6 ayda bir kontrol ve profesyonel temizliği aksatmayın.

Ayrıntılı bakım önerileri için [İmplant Sonrası Bakım](/blog/implant-sonrasi-bakim) yazımıza bakabilirsiniz.

## Dentakim'de değerlendirme

Muayenede sağlık geçmişiniz, ilaçlarınız ve kan değerleriniz sorulur. İmplant için uygunsanız plan buna göre hazırlanır; gerekiyorsa önce diş eti tedavisi veya kan şekeri kontrolü önerilir. Ayrıntılar için [İmplant Tedavisi](/hizmetler/implant-tedavisi) sayfamıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Risk factors and indicators for peri-implant diseases: AO/AAP systematic review",
        publisher: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/40489307/",
      },
      {
        title: "Dental Implants",
        publisher: "Leeds Teaching Hospitals NHS Trust",
        url: "https://www.leedsth.nhs.uk/patients/resources/dental-implants/",
      },
    ],
    faqs: [
      {
        question: "Şeker hastasına implant yapılır mı?",
        answer:
          "Kan şekeri kontrol altındaysa çoğu zaman yapılabilir. Güncel kan değerleri, ilaçlar ve diş eti sağlığı muayenede değerlendirilir.",
      },
      {
        question: "Sigara içenlere implant yapılır mı?",
        answer:
          "Yapılabilir, ancak sigara iyileşmeyi yavaşlatır ve implant çevresinde sorun riskini artırır. İşlem öncesi ve iyileşme döneminde sigarayı bırakmanız önerilir.",
      },
    ],
  },
  {
    slug: "takma-disten-sabit-dise-gecis",
    title: "Takma Dişten Kurtulmak: Hareketli Protezden Sabit Dişe Geçiş",
    excerpt:
      "Oynayan takma dişe alternatifler: implant destekli protez, All-on-4, All-on-6 ve hibrit protez. Hangi seçenek kimlere uygun, süreç nasıl işler?",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "8 dk",
    category: "İmplant",
    serviceSlug: "all-on-4-implant",
    whatsappMessage: "Merhaba, takma dişim oynuyor. Sabit diş seçenekleri hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Takma dişi oynayan, yemek yerken veya konuşurken rahatsız olan hastalar için implant destekli çözümler vardır. 2–4 implant üzerine takılan protez oynamayı azaltır; [All-on-4](/hizmetler/all-on-4-implant), [All-on-6](/hizmetler/all-on-6-implant) veya [hibrit protez](/hizmetler/hibrit-protez) ile ise dişler tamamen sabit hale getirilir. Hangisinin uygun olduğu kemik durumuna, beklentinize ve bütçenize göre belirlenir.

## Takma diş neden zamanla oynamaya başlar?

Diş kaybından sonra çene kemiği uyarılmadığı için zamanla erir. Kemik eridikçe protezin oturduğu zemin değişir ve protez oynamaya başlar. Bu yüzden yıllar içinde protezin yeniden yapılması veya astarlanması gerekebilir. Alt çenede dil ve kas hareketleri nedeniyle bu sorun daha belirgindir.

## Seçenekler nelerdir?

- **İmplant destekli hareketli protez:** Alt veya üst çeneye yerleştirilen 2–4 implant üzerine çıtçıtlı sistemle takılan protezdir. Protez yine çıkarılarak temizlenir; ancak oynaması belirgin şekilde azalır.
- **All-on-4:** Dört implant üzerine sabit bir diş sırası yapılır. Arka bölgedeki implantlar açılı yerleştirilerek kemik yetersizliği olan bölgelerden kaçınılabilir.
- **All-on-6:** Altı implant ile yükün daha geniş bir alana dağıtıldığı sabit plandır. Kemik hacmi yeterli olan hastalarda tercih edilebilir.
- **Hibrit protez:** İmplantlara vidalanan, hekim tarafından sökülüp temizlenebilen sabit protezdir.

Farkları [All-on-4 mü All-on-6 mı?](/blog/all-on-4-mu-all-on-6-mi) yazımızda ayrıntılı karşılaştırdık.

## Hangi seçenek kime uygun?

- Bütçe öncelikliyse ve protezi çıkarıp temizlemek sizi rahatsız etmiyorsa implant destekli hareketli protez iyi bir başlangıç olabilir.
- Dişlerin tamamen sabit olmasını istiyorsanız All-on-4, All-on-6 veya hibrit protez planlanır.
- Kemik erimesi ileri düzeydeyse açılı implant kullanılan planlar veya [kemik grefti](/hizmetler/kemik-grefti-sinus-lifting) değerlendirilir.

> Uygun plan muayene ve görüntüleme sonrası belirlenir. Gerektiğinde görüntüleme merkezinde tomografi istenir.

## Tedavi süresince dişsiz kalır mıyım?

Çoğu planda hayır. Uygun vakalarda implantlar yerleştirildikten sonra aynı gün veya birkaç gün içinde geçici sabit diş takılabilir. Kalıcı dişler, implantlar kemikle kaynaştıktan sonra yapılır. Ayrıntılar için [Tek Günde İmplant Mümkün mü?](/blog/tek-gunde-implant-mumkun-mu) yazımıza bakabilirsiniz.

## Sabit dişlerin bakımı nasıl yapılır?

Sabit dişler ağızdan çıkarılmaz. Günlük fırçalamaya ek olarak ara yüz fırçası ve ağız duşu kullanılması önerilir. Düzenli kontroller ve profesyonel temizlik, implantların uzun süre sağlıklı kalması için önemlidir.

## Dentakim'de süreç

1. Muayene ve röntgen; gerekirse tomografi.
2. Mevcut protezinizin ve beklentilerinizin değerlendirilmesi.
3. Seçeneklerin; implant sayısı, süre ve maliyetle birlikte yazılı olarak sunulması.
4. Cerrahi aşama ve uygunsa geçici sabit diş.
5. İyileşme sonrası kalıcı dişlerin yapılması ve düzenli kontroller.

Ön görüşme için bizi arayabilir veya WhatsApp'tan yazabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Implant Supported Dentures",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/24303-implant-supported-dentures",
      },
      {
        title: "Dentures",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10900-dentures",
      },
    ],
    faqs: [
      {
        question: "Takma dişi sabitlemek için kaç implant gerekir?",
        answer:
          "Hareketli protezi sabitlemek için genellikle 2–4 implant yeterlidir. Tamamen sabit dişler için çoğu zaman 4 veya 6 implant planlanır.",
      },
      {
        question: "Uzun süre takma diş kullandım, kemiğim yeterli mi?",
        answer:
          "Uzun süre protez kullanımında kemik erimesi görülebilir. Kemik durumu röntgen ve gerekirse tomografi ile değerlendirilir; açılı implantlar veya kemik grefti ile çoğu vakada çözüm planlanabilir.",
      },
      {
        question: "Sabit dişler takma diş gibi geceleri çıkarılır mı?",
        answer:
          "Hayır. All-on-4, All-on-6 ve hibrit protez sabittir; hasta tarafından çıkarılmaz. Hibrit protez kontrol randevularında hekim tarafından sökülüp temizlenebilir.",
      },
    ],
  },
  {
    slug: "lamina-dislere-zarar-verir-mi",
    title: "Lamina Dişlere Zarar Verir mi? Ne Kadar Aşındırılır",
    excerpt:
      "Lamina için dişlerden ne kadar aşındırma yapılır, işlem geri alınabilir mi, kimlere uygun değildir? Lamina öncesi bilmeniz gerekenler.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Estetik Diş Hekimliği",
    serviceSlug: "lamina-veneer",
    whatsappMessage: "Merhaba, lamina için uygun olup olmadığımı öğrenmek istiyorum.",
    content: `
Kısa cevap: Lamina, dişin ön yüzünden genellikle yarım milimetre civarında ince bir mine tabakası aşındırılarak uygulanır. Bu aşındırma kalıcıdır; yani lamina geri alınabilen bir işlem değildir. Doğru endikasyonda ve iyi planlandığında dişe zarar vermez; ancak sağlıklı dişlere gereksiz yere yapılmamalıdır.

## Lamina için diş ne kadar aşındırılır?

Lamina, dişin ön yüzüne yapıştırılan ince porselen yapraklardır. Yeterli kalınlık ve doğal görünüm için dişin ön yüzünden genellikle 0,3–0,7 mm arası mine kaldırılır. Bazı vakalarda, örneğin dişler küçük veya arada boşluk varsa, çok az aşındırma ile veya aşındırmasız uygulama mümkün olabilir.

## Lamina hangi durumlarda zarar verebilir?

- Diş eti hastalığı veya çürük tedavi edilmeden uygulanırsa
- Yoğun diş sıkma ve gıcırdatma kontrol altına alınmadan yapılırsa
- Mine dokusu çok aşındırılır ve dentine kadar ilerlenirse
- Kapanış (ısırma) ilişkisi değerlendirilmeden planlanırsa

Bu nedenle lamina öncesi ağız sağlığı ve kapanış mutlaka değerlendirilir. Diş sıkma varsa [gece plağı](/hizmetler/gece-plagi-bruksizm) önerilir.

> Lamina kalıcı bir işlemdir. Kararı acele vermemek ve sonucu önceden prova ile görmek önemlidir.

## Lamina kimlere uygun değildir?

- Dişlerinde büyük dolgular veya kırıklar olanlar (bu durumda [zirkonyum](/hizmetler/protez-zirkonyum) daha uygun olabilir)
- Diş eti hastalığı tedavi edilmemiş olanlar
- Çapraşıklığı belirgin olanlar (önce [şeffaf plak](/hizmetler/seffaf-plak-tedavisi) ile hizalama düşünülebilir)
- Yalnızca renk değişikliği isteyenler (önce [beyazlatma](/hizmetler/dis-beyazlatma) denenebilir)

## Aşındırmayı azaltmanın yolları

Dijital gülüş tasarımı ve ağız içi prova, hangi dişten ne kadar aşındırma gerektiğini önceden belirlemeyi sağlar. Hafif çapraşıklıkta önce dişleri hizalamak da daha az aşındırma ile daha iyi sonuç verebilir.

## Lamina ömrü ne kadar?

İyi bakımla lamina uzun yıllar kullanılabilir. Ömrü; ağız hijyeni, diş sıkma alışkanlığı, beslenme ve düzenli kontrollere bağlıdır. Sert cisimleri (kalem, buz, kabuklu yemiş) ısırmaktan kaçınmak önerilir.

## Dentakim'de lamina süreci

Muayenede dişleriniz, diş eti sağlığınız ve kapanışınız değerlendirilir. Dijital tasarım ve prova ile yeni gülüşünüzü kalıcı işlemden önce görürsünüz. Ayrıntılar için [Lamina](/hizmetler/lamina-veneer) sayfamıza ve [Lamina mı Zirkonyum mu?](/blog/lamina-mi-zirkonyum-mu) yazımıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental Veneers",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers",
      },
    ],
    faqs: [
      {
        question: "Lamina çıkarılırsa dişler eski haline döner mi?",
        answer:
          "Hayır. Lamina için yapılan aşındırma kalıcıdır. Lamina çıkarılırsa yerine yeni bir lamina veya farklı bir restorasyon yapılması gerekir.",
      },
      {
        question: "Aşındırmasız lamina mümkün mü?",
        answer:
          "Dişler küçükse veya aralarında boşluk varsa bazı vakalarda çok az aşındırma ile ya da aşındırmasız uygulama mümkün olabilir. Uygunluk muayene ve dijital tasarım ile belirlenir.",
      },
      {
        question: "Lamina takarken ağrı olur mu?",
        answer:
          "Aşındırma ve yapıştırma işlemleri genellikle lokal anestezi ile yapılır. İşlem sonrası birkaç gün hafif hassasiyet olabilir.",
      },
    ],
  },
  {
    slug: "zirkonyum-kaplama-kac-yil-dayanir",
    title: "Zirkonyum Kaplama Kaç Yıl Dayanır? Ömrünü Uzatan 7 Alışkanlık",
    excerpt:
      "Zirkonyum kaplamanın ömrünü belirleyen etkenler: ağız hijyeni, diş sıkma, diş eti sağlığı ve kontroller. Kaplamanın değişmesi gerektiğini gösteren işaretler.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Protez",
    serviceSlug: "protez-zirkonyum",
    whatsappMessage: "Merhaba, zirkonyum kaplama hakkında bilgi almak ve muayene olmak istiyorum.",
    content: `
Kısa cevap: Doğru planlanmış ve iyi bakılan zirkonyum kaplamalar uzun yıllar kullanılabilir. Ömrü belirleyen asıl etken malzemenin kendisi değil; altındaki dişin ve diş etinin sağlığı, diş sıkma alışkanlığı ve düzenli kontrollerdir. Kaplama sağlam kalsa bile kenarında çürük veya diş eti çekilmesi oluşursa yenilenmesi gerekebilir.

## Zirkonyum neden dayanıklıdır?

Zirkonyum, yüksek kırılma dayanımına sahip bir seramiktir. Metal içermediği için diş eti kenarında koyu çizgi oluşturmaz ve doku ile uyumludur. Tek parça (monolitik) zirkonyum özellikle arka dişlerde çiğneme kuvvetlerine karşı dayanıklıdır.

## Kaplamanın ömrünü kısaltan durumlar

- **Kaplama kenarında çürük:** Kaplama çürümez, ancak altındaki doğal diş çürüyebilir.
- **Diş eti hastalığı ve çekilmesi:** Kaplama kenarı açığa çıkabilir, estetik ve hassasiyet sorunu oluşabilir.
- **Diş sıkma ve gıcırdatma:** Aşırı kuvvetler kırılma riskini artırabilir.
- **Sert cisimleri ısırmak:** Buz, kalem, şişe kapağı gibi alışkanlıklar risk oluşturur.
- **Kontrollerin aksatılması:** Küçük sorunlar fark edilmeden büyüyebilir.

## Ömrünü uzatan 7 alışkanlık

1. Günde iki kez, diş eti kenarına odaklanarak fırçalayın.
2. Kaplamaların arasını diş ipi veya ara yüz fırçası ile temizleyin.
3. Diş sıkıyorsanız [gece plağı](/hizmetler/gece-plagi-bruksizm) kullanın.
4. Sert cisimleri dişlerinizle kırmayın.
5. 6 ayda bir kontrol ve profesyonel temizlik yaptırın.
6. Şekerli ve asitli içecekleri sık tüketmekten kaçının.
7. Diş eti kanaması fark ederseniz kontrolü ertelemeyin.

> Kaplama çevresinde hassasiyet, kötü koku, diş eti kanaması veya sallanma fark ederseniz kliniğinize başvurun.

## Kaplamanın değişmesi gerektiğini gösteren işaretler

- Kaplama kenarında renk değişikliği veya boşluk
- Kaplamanın sallanması veya düşmesi
- Diş eti çekilmesi nedeniyle kenarın görünmesi
- Kaplamada çatlak veya kırık
- Altındaki dişte ağrı

## Eski metal porselen kaplamalar değiştirilmeli mi?

Sorunsuz kullanılan bir kaplamanın yalnızca malzemesi nedeniyle değiştirilmesi her zaman gerekmez. Ancak diş eti kenarında koyu çizgi, estetik şikayet veya kenar sorunu varsa zirkonyum ile yenilenmesi düşünülebilir. Farklar için [Zirkonyum mu Porselen mi?](/blog/zirkonyum-mu-porselen-mi) yazımıza bakabilirsiniz.

## Dentakim'de kontrol ve yenileme

Mevcut kaplamalarınızın durumu muayene ve röntgen ile değerlendirilir. Yenileme gerekiyorsa seçenekler ve maliyet yazılı olarak paylaşılır. Ayrıntılar için [Zirkonyum Kaplama](/hizmetler/protez-zirkonyum) sayfamıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental Crowns",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10923-dental-crowns",
      },
    ],
    faqs: [
      {
        question: "Zirkonyum kaplama çürür mü?",
        answer:
          "Zirkonyumun kendisi çürümez; ancak kaplamanın altındaki doğal diş, özellikle kenar bölgesinde çürüyebilir. Bu yüzden düzenli temizlik ve kontrol önemlidir.",
      },
      {
        question: "Zirkonyum kaplama kırılır mı?",
        answer:
          "Zirkonyum dayanıklı bir malzemedir; ancak yoğun diş sıkma veya sert cisimleri ısırma gibi durumlarda kırılma veya yüzeyde çatlama görülebilir.",
      },
    ],
  },
  {
    slug: "seffaf-plak-tedavisi-kac-ay-surer",
    title: "Şeffaf Plak Tedavisi Kaç Ay Sürer? Süreyi Etkileyen Etkenler",
    excerpt:
      "Şeffaf plak (aligner) tedavi süresi vakaya göre değişir. Hafif, orta ve ileri düzey çapraşıklıkta ortalama süreler, günlük kullanım ve pekiştirme dönemi.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Ortodonti",
    serviceSlug: "seffaf-plak-tedavisi",
    whatsappMessage: "Merhaba, şeffaf plak tedavisi için uygun olup olmadığımı ve tedavi süresini öğrenmek istiyorum.",
    content: `
Kısa cevap: Şeffaf plak tedavisi hafif çapraşıklıklarda genellikle birkaç ay, orta düzey vakalarda yaklaşık 6–12 ay, daha karmaşık vakalarda 12 ay veya daha uzun sürebilir. Süreyi en çok etkileyen şey, plakların günde 20–22 saat düzenli takılmasıdır. Tedavi sonrası dişlerin yerinde kalması için pekiştirme (retansiyon) dönemi gerekir.

## Tedavi süresini neler belirler?

- **Çapraşıklığın derecesi:** Hafif dizilim bozuklukları daha kısa sürede düzelir.
- **Kapanış sorunu:** Alt-üst çene ilişkisinin düzeltilmesi gerekiyorsa süre uzar.
- **Günlük kullanım süresi:** Plakların gün içinde uzun süre çıkarılması tedaviyi geciktirir.
- **Kontrollere düzenli gelme:** Plan zamanında güncellenmezse süre uzayabilir.
- **İnce ayar (revizyon) plakları:** Bazı vakalarda tedavi sonunda ek plaklar gerekebilir.

## Günde kaç saat takılmalı?

Genellikle 20–22 saat. Plaklar yalnızca yemek yerken, su dışında içecek içerken ve dişleri fırçalarken çıkarılır. Her yeni plak setine geçişte 1–2 gün hafif baskı hissi normaldir.

## Şeffaf plak mı, tel mi daha hızlı?

Her iki yöntemde de süre, vakanın zorluğuna göre değişir. Şeffaf plak; görünmezlik, çıkarılabilirlik ve kolay temizlik avantajı sunar, ancak düzenli kullanım hastanın sorumluluğundadır. Ayrıntılı karşılaştırma için [Şeffaf Plak mı Tel mi?](/blog/seffaf-plak-mi-tel-mi) yazımıza bakabilirsiniz.

> Tedavi süresi, dijital planlama sonrası size özel olarak belirlenir. Burada verilen süreler genel bilgi içindir.

## Tedaviden sonra ne olur?

Dişler tedavi sonrası eski konumuna dönme eğilimindedir. Bu nedenle pekiştirme plakları (genellikle geceleri) veya dişlerin arkasına yapıştırılan ince teller kullanılır. Pekiştirme dönemi ihmal edilirse dişlerde yeniden kayma görülebilir.

## Yetişkinler şeffaf plak kullanabilir mi?

Evet. Diş ve diş eti sağlığı uygunsa ortodontik tedavi için üst yaş sınırı yoktur. Birçok yetişkin, iş ve sosyal yaşamında fark edilmediği için şeffaf plağı tercih eder. Şeffaf plak sistemleri hakkında bilgi için [Invisalign Nedir?](/blog/invisalign-nedir-seffaf-plak-markalari) yazımıza bakabilirsiniz.

## Dentakim'de şeffaf plak süreci

1. Ortodontik muayene, röntgen ve fotoğraflar.
2. Dijital ölçü ve tedavi simülasyonu.
3. Tahmini süre, plak sayısı ve maliyetin yazılı olarak paylaşılması.
4. Plakların teslimi ve düzenli kontroller.
5. Tedavi sonunda pekiştirme planı.

Ortodonti tedavilerimiz ortodontist hekimimiz tarafından planlanır. Ayrıntılar için [Şeffaf Plak Tedavisi](/hizmetler/seffaf-plak-tedavisi) sayfamıza bakabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Clear Aligners",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/clear-aligners",
      },
      {
        title: "Braces vs. Clear Aligners",
        publisher: "American Association of Orthodontists",
        url: "https://aaoinfo.org/whats-trending/braces-vs-clear-aligners/",
      },
    ],
    faqs: [
      {
        question: "Şeffaf plak tedavisi en kısa kaç ay sürer?",
        answer:
          "Hafif dizilim bozukluklarında birkaç ay içinde tamamlanabilir. Kesin süre dijital planlama sonrası belirlenir.",
      },
      {
        question: "Plakları takmayı unutursam ne olur?",
        answer:
          "Plaklar gün içinde uzun süre takılmazsa dişler planlanan hareketi yapamaz ve tedavi uzayabilir. Bazı durumlarda yeni ölçü ve plan gerekebilir.",
      },
      {
        question: "Tedavi bitince dişler geri kayar mı?",
        answer:
          "Pekiştirme plakları veya sabit pekiştirme teli kullanılmazsa dişler eski konumuna dönme eğilimi gösterebilir. Bu yüzden tedavi sonrası pekiştirme önemlidir.",
      },
    ],
  },
  {
    slug: "on-disler-arasi-bosluk-nasil-kapatilir",
    title: "Ön Dişler Arası Boşluk Nasıl Kapatılır? Bonding, Lamina, Plak",
    excerpt:
      "Ön dişler arasındaki boşluk (diastema) neden olur ve nasıl kapatılır? Bonding, lamina ve şeffaf plak seçeneklerinin farkları ve hangisinin kime uygun olduğu.",
    date: "2026-12-09",
    updatedAt: "2026-12-24",
    readTime: "6 dk",
    category: "Estetik Diş Hekimliği",
    serviceSlug: "gulus-tasarimi",
    whatsappMessage: "Merhaba, ön dişlerimin arasındaki boşluğun kapatılması hakkında bilgi almak istiyorum.",
    content: `
Kısa cevap: Ön dişler arasındaki boşluk (diastema) üç temel yöntemle kapatılabilir: küçük boşluklar için tek seansta uygulanan kompozit bonding, renk ve form değişikliği de isteniyorsa lamina, dişlerin konumunun düzeltilmesi gerekiyorsa şeffaf plak veya tel tedavisi. Hangisinin uygun olduğu boşluğun büyüklüğüne, nedenine ve diğer dişlerin durumuna bağlıdır.

## Ön dişler arasında boşluk neden olur?

- Dişlerin çene boyutuna göre küçük olması
- Üst dudağı diş etine bağlayan bağın (frenulum) kalın veya aşağıda olması
- Eksik veya küçük yan dişler
- Dil itme veya parmak emme gibi alışkanlıklar
- Diş eti hastalığı nedeniyle dişlerin yer değiştirmesi

Sonradan ortaya çıkan veya büyüyen boşluklar diş eti hastalığının işareti olabilir. Bu durumda önce diş eti tedavisi gerekir.

## Kapatma yöntemleri

- **Bonding (kompozit):** Diş renginde dolgu malzemesi ile boşluk kapatılır. Genellikle tek seansta, diş aşındırmadan veya çok az aşındırarak yapılır. Zamanla renk değişimi olabilir ve yenileme gerekebilir. Ayrıntılar [Bonding Nedir?](/blog/bonding-nedir) yazımızda.
- **Lamina:** İnce porselen yapraklar ile boşluk kapatılır; aynı zamanda renk ve form da düzeltilebilir. Porselen renk değişimine karşı daha dirençlidir. [Lamina](/hizmetler/lamina-veneer) sayfamıza bakabilirsiniz.
- **Şeffaf plak veya tel:** Dişlerin kendisi hareket ettirilerek boşluk kapatılır. Dişlere bir şey eklenmez; ancak tedavi süresi daha uzundur. [Şeffaf Plak Tedavisi](/hizmetler/seffaf-plak-tedavisi) sayfamızda ayrıntılar var.

## Hangi yöntem kime uygun?

- Tek ve küçük bir boşluk varsa ve dişlerin rengi, formu iyi ise bonding genellikle yeterlidir.
- Boşlukla birlikte renk ve form da değiştirilmek isteniyorsa lamina düşünülebilir.
- Birden fazla diş arasında boşluk veya kapanış sorunu varsa ortodontik tedavi önerilir.
- Bazı vakalarda yöntemler birleştirilir: önce plak ile dişler toplanır, ardından küçük bonding veya lamina ile form düzeltilir.

> Boşluk kapatıldıktan sonra yeniden açılmaması için nedeninin (frenulum, alışkanlık, diş eti) değerlendirilmesi önemlidir.

## Dentakim'de nasıl planlanır?

Muayenede boşluğun nedeni, diş eti sağlığınız ve kapanışınız değerlendirilir. Seçenekler; süre, aşındırma ihtiyacı ve maliyetleri ile birlikte anlatılır. Gülüşünüzün bütününe uygun bir plan için [Gülüş Tasarımı](/hizmetler/gulus-tasarimi) sayfamıza da göz atabilirsiniz.
    `.trim(),
    sources: [
      {
        title: "Dental Bonding",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/10922-dental-bonding",
      },
      {
        title: "Dental Veneers",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers",
      },
    ],
    faqs: [
      {
        question: "Diş arası boşluk tek seansta kapatılır mı?",
        answer:
          "Küçük boşluklar uygun vakalarda kompozit bonding ile tek seansta kapatılabilir. Lamina birkaç seans, ortodontik tedavi ise aylar sürer.",
      },
      {
        question: "Bonding mi lamina mı daha uzun ömürlü?",
        answer:
          "Porselen lamina renk değişimine ve aşınmaya karşı genellikle daha dirençlidir. Bonding ise daha az müdahale gerektirir ancak zamanla cila veya yenileme gerekebilir.",
      },
    ],
  },
  {
    slug: "kanal-tedavisi-mi-dis-cekimi-mi",
    title: "Kanal Tedavisi mi Diş Çekimi mi? Dişi Kurtarmak Ne Zaman Mümkün",
    excerpt:
      "Kanal tedavisi ile diş çekimi arasındaki farklar, dişin kurtarılabildiği ve çekimin gerektiği durumlar, çekim sonrası implant ve köprü seçenekleri.",
    date: "2026-12-22",
    readTime: "4 dk",
    category: "Kanal Tedavisi",
    serviceSlug: "kanal-tedavisi",
    whatsappMessage: "Merhaba, dişimin kurtarılıp kurtarılamayacağını öğrenmek için muayene olmak istiyorum.",
    content: `
Kısa cevap: Diş sağlam biçimde onarılabiliyorsa öncelik genellikle kanal tedavisiyle doğal dişi korumaktır. Kırık diş etinin altına iniyorsa, geriye restorasyonu taşıyacak yeterli doku kalmadıysa veya kemik desteği çok azaldıysa çekim gerekebilir. Karar muayene ve röntgenle verilir.

## Neden önce dişi korumak düşünülür?

Kanal tedavisinde dişin içindeki iltihaplı veya enfekte doku temizlenir, kanallar doldurulur ve diş yeniden kapatılır. Böylece kendi kökünüz yerinde kalır. Çekilen dişin yeri ise çoğu zaman implant veya köprüyle tamamlanır; boşluk uzun süre bırakılırsa komşu dişler o yöne doğru kayabilir.

## Diş hangi durumda kurtarılabilir?

- Çürük ilerlemiş olsa da dolgu veya kaplamayı taşıyacak sağlam diş dokusu varsa
- Kök boyunca uzanan bir kırık yoksa
- Dişi çevreleyen kemik ve diş eti desteği yeterliyse
- Kanallara ulaşılıp temizlenebiliyorsa

## Çekim ne zaman gündeme gelir?

- Kök dikey olarak kırılmışsa
- Çürük veya kırık, dişin onarılamayacağı kadar derine iniyorsa
- İleri diş eti hastalığı nedeniyle diş belirgin biçimde sallanıyorsa
- Önceki tedaviler sonuç vermemişse ve yenileme uygun görülmüyorsa

## Ağrı geçti, yine de tedavi gerekir mi?

Evet, muayene gerekir. Şiddetli ağrının kendiliğinden kesilmesi iyileşme anlamına gelmeyebilir; dişin siniri canlılığını yitirmiş, enfeksiyon ise sürüyor olabilir. Ağrı kesici ve antibiyotik kullanmak da kaynağı ortadan kaldırmaz.

> Yüzde yayılan şişlik, ateş, yutma veya nefes alma güçlüğü varsa beklemeden acil sağlık hizmetine başvurun.

## Kanal tedavisinden sonra kaplama gerekir mi?

Her zaman değil. Az doku kaybı olan ön dişlerde dolgu yeterli olabilir. Arka dişlerde çiğneme kuvveti daha yüksek olduğu için, kaybedilen dokuya göre [zirkonyum kaplama](/hizmetler/protez-zirkonyum) gibi dişi saran bir restorasyon önerilebilir.

## Çekim kaçınılmazsa sonraki adım nedir?

Çekimden önce boşluğun nasıl tamamlanacağını konuşmak planı kolaylaştırır. Komşu dişlerin durumu, kemik ve genel sağlık değerlendirilir. İki temel seçeneği [İmplant mı Köprü mü?](/blog/implant-mi-kopru-mu) yazımızda karşılaştırdık.

## Muayenede hangi soruları sormalı?

1. Dişim onarılabilir mi, uzun vadede beklentiniz nedir?
2. Kanal tedavisinden sonra dolgu mu kaplama mı gerekecek?
3. Çekilirse boşluk nasıl ve ne zaman tamamlanacak?
4. İki seçeneğin toplam süresi ve maliyeti nasıl değişiyor?

İşlemin aşamaları için [Kanal Tedavisi](/hizmetler/kanal-tedavisi) sayfamıza bakabilirsiniz.
    `.trim(),
    faqs: [
      {
        question: "Çekim kanal tedavisinden daha mı ucuz?",
        answer:
          "Yalnızca işlem olarak bakıldığında öyle görünebilir. Karşılaştırmaya, çekilen dişin yerine yapılacak implant veya köprünün maliyetini de eklemek gerekir.",
      },
      {
        question: "Kanal tedavili diş yeniden ağrıyabilir mi?",
        answer:
          "Evet. Yeni çürük, sızıntı, kırık veya kanalda kalan enfeksiyon ağrıya yol açabilir. Bu durumda kanal tedavisinin yenilenmesi ya da başka seçenekler değerlendirilir.",
      },
    ],
    sources: [
      {
        title: "Root Canal vs Extraction",
        publisher: "American Association of Endodontists",
        url: "https://www.aae.org/patients/root-canal-treatment/what-is-a-root-canal/root-canal-vs-extraction/",
      },
      {
        title: "Root canal treatment",
        publisher: "NHS 111 Wales",
        url: "https://111.wales.nhs.uk/Rootcanaltreatment/",
      },
    ],
  },
  {
    slug: "kirik-dis-tedavisi",
    title: "Kırık Diş Nasıl Tedavi Edilir? İlk Yapılacaklar ve Seçenekler",
    excerpt:
      "Dişiniz kırıldığında ilk ne yapmalısınız? Küçük kırıktan kök kırığına tedavi seçenekleri: bonding, dolgu, lamina, kaplama ve kanal tedavisi.",
    date: "2026-12-22",
    readTime: "4 dk",
    category: "Acil Diş Tedavisi",
    serviceSlug: "dis-dolgusu",
    whatsappMessage: "Merhaba, dişim kırıldı. En yakın uygun randevu için bilgi almak istiyorum.",
    content: `
Kısa cevap: Kırılan parçayı bulursanız sütün içinde saklayın ve yanınızda getirin; bazı durumlarda yapıştırılabilir. Tedavi, kırığın derinliğine göre değişir: küçük kırıklarda bonding veya dolgu, büyük kayıplarda kaplama, sinire ulaşan kırıklarda kanal tedavisi gerekebilir.

## Diş kırılınca ilk ne yapmalı?

1. Ağzınızı ılık suyla nazikçe çalkalayın.
2. Kırık parçayı bulursanız sütte saklayın.
3. Kanama varsa temiz bir gazlı bezle hafifçe bastırın.
4. O tarafla çiğnemeyin; çok sıcak ve soğuktan kaçının.
5. Aynı gün diş hekiminizi arayın.

> Dişin üzerine aspirin veya kolonya koymayın; diş etini tahriş edebilir. Çarpma sonrası bilinç kaybı, kusma veya şiddetli baş ağrısı varsa önce acil servise gidin.

## Diş tamamen yerinden çıktıysa ne yapmalı?

Kalıcı dişte süre çok önemlidir. Dişi kökünden değil taç kısmından tutun. Kirliyse ovmadan, kısa süre süt veya suyla durulayın. Mümkünse yuvasına yerleştirip temiz bir beze hafifçe ısırın; mümkün değilse sütün içinde taşıyın ve ideal olarak 30 dakika içinde bir diş hekimine ulaşın. Yerinden çıkan süt dişi ise yuvasına geri konmaz, çünkü alttaki kalıcı dişe zarar verebilir.

## Kırığa göre tedavi seçenekleri

- **Yalnızca minede küçük kırık:** Kenar düzeltilebilir veya [bonding](/blog/bonding-nedir) ile tamamlanabilir.
- **Orta büyüklükte kırık:** Kompozit [dolgu](/hizmetler/dis-dolgusu) yapılabilir; ön dişte uygun durumda [lamina](/hizmetler/lamina-veneer) değerlendirilir.
- **Büyük doku kaybı:** Dişi saran bir [kaplama](/hizmetler/protez-zirkonyum) gerekebilir.
- **Sinire ulaşan kırık:** Önce [kanal tedavisi](/hizmetler/kanal-tedavisi), ardından dolgu veya kaplama planlanabilir.
- **Kök boyunca kırık:** Diş korunamayabilir; çekim sonrası implant veya köprü konuşulur.

## Ağrımıyorsa beklenebilir mi?

Ağrı olmaması kırığın önemsiz olduğunu göstermez. Çatlak diş kemik gibi kendiliğinden kaynaşmaz ve zamanla ilerleyebilir. Isırırken gelen kısa ve keskin ağrı, gözle görülmeyen bir çatlağın işareti olabilir.

## Dişler neden kırılır?

- Çarpma ve spor yaralanmaları
- Sert cisim veya kabuklu yemiş ısırma
- Büyük eski dolgular ve derin çürükler
- [Diş sıkma ve gıcırdatma](/blog/dis-sikma-bruksizm-gece-plagi)

Sıkma alışkanlığı varsa onarımın yanında nedenin de ele alınması gerekir; aksi halde yeni restorasyon da kırılabilir.

## Kliniğe gelmeden önce

Kırığın ne zaman ve nasıl olduğunu, ağrının ne zaman geldiğini not edin. Telefonla aradığınızda bu bilgileri paylaşmanız, durumun ne kadar acil olduğunu değerlendirmemize yardımcı olur.
    `.trim(),
    faqs: [
      {
        question: "Kırılan diş parçası yapıştırılabilir mi?",
        answer:
          "Parça bütün ve uygun durumdaysa bazı vakalarda yapıştırılabilir. Parçayı sütte saklayıp en kısa sürede hekime götürün.",
      },
      {
        question: "Kırık diş kendiliğinden iyileşir mi?",
        answer:
          "Hayır. Diş dokusu kemik gibi kaynaşmaz. Küçük kırıklar şikâyet yaratmasa da çatlak veya çürük açısından kontrol edilmelidir.",
      },
    ],
    sources: [
      {
        title: "Chipped, broken or cracked tooth",
        publisher: "NHS",
        url: "https://www.nhs.uk/conditions/chipped-broken-or-cracked-tooth/",
      },
      {
        title: "Knocked Out Teeth",
        publisher: "American Association of Endodontists",
        url: "https://www.aae.org/patients/dental-symptoms/knocked-out-teeth/",
      },
      {
        title: "Cracked Teeth",
        publisher: "American Association of Endodontists",
        url: "https://www.aae.org/patients/dental-symptoms/cracked-teeth/",
      },
    ],
  },
  {
    slug: "disler-neden-sararir",
    title: "Dişler Neden Sararır? Nedene Göre Beyazlatma Seçenekleri",
    excerpt:
      "Diş sararmasının nedenleri: çay, kahve, sigara, yaş, ilaçlar ve travma. Hangi lekede temizlik, hangisinde beyazlatma, bonding veya lamina düşünülür?",
    date: "2026-12-22",
    readTime: "4 dk",
    category: "Diş Beyazlatma",
    serviceSlug: "dis-beyazlatma",
    whatsappMessage: "Merhaba, dişlerimdeki sararma için hangi yöntemin uygun olduğunu öğrenmek istiyorum.",
    content: `
Kısa cevap: Dişler ya dış yüzeyde biriken lekeler (çay, kahve, sigara) ya da dişin iç yapısındaki değişiklikler (yaş, travma, bazı ilaçlar) nedeniyle sararır. Yüzey lekelerinde profesyonel temizlik yeterli olabilir; içten gelen renk değişikliklerinde beyazlatma, bonding veya lamina değerlendirilir.

## Dıştan gelen lekeler nelerdir?

- Çay, kahve, kırmızı şarap ve koyu renkli gıdalar
- Sigara ve diğer tütün ürünleri
- Üzerinde leke tutan plak ve diş taşı

Bu lekeler mine yüzeyindedir. Bu yüzden ilk adım çoğu zaman [diş taşı temizliği](/blog/dis-tasi-temizligi-zararli-mi) ve cilalamadır.

## İçten gelen renk değişikliği neden olur?

- **Yaş:** Mine zamanla incelir ve alttaki daha sarı dentin tabakası görünür hale gelir.
- **Travma:** Darbe alan tek bir diş zamanla grileşebilir.
- **İlaçlar:** Çocuklukta kullanılan bazı antibiyotikler kalıcı renk değişikliği bırakabilir.
- **Kanal tedavisi:** Bazı dişler tedaviden sonra koyulaşabilir.
- **Genetik:** Doğal diş rengi kişiden kişiye değişir.

> Tek bir dişiniz grileştiyse bunu yalnızca estetik sorun saymayın. Sinirin canlılığını yitirdiğini gösterebilir; muayene gerekir.

## Hangi durumda hangi yöntem?

- **Yüzey lekesi:** Profesyonel temizlik
- **Genel sararma, sağlıklı dişler:** [Diş beyazlatma](/hizmetler/dis-beyazlatma)
- **Kanal tedavili tek koyu diş:** Uygun vakada dişin içinden beyazlatma
- **Küçük leke veya form bozukluğu:** [Bonding](/blog/bonding-nedir)
- **Beyazlatmaya yanıt vermeyen belirgin renklenme:** [Lamina](/hizmetler/lamina-veneer) veya kaplama

## Dolgu ve kaplamalar beyazlar mı?

Hayır. Beyazlatma yalnızca doğal diş dokusunda etkilidir. Ön dişlerinizde dolgu veya kaplama varsa beyazlatma sonrası renk farkı oluşabilir ve bunların yenilenmesi gündeme gelebilir. Bu nedenle sıralama önemlidir: önce beyazlatma, sonra yeni restorasyon.

## Karbonat ve limon işe yarar mı?

Limon asitlidir ve mineyi aşındırabilir. Aşındırıcı tozlarla sert fırçalama da mineye zarar verebilir. Mine incelince alttaki sarı tabaka daha çok görünür; yani amaçlananın tersi olabilir.

## Sararmayı azaltmak için ne yapılabilir?

1. Çay ve kahveden sonra ağzınızı suyla çalkalayın.
2. Günde iki kez florürlü macunla, yumuşak fırçayla fırçalayın.
3. Diş aralarını her gün temizleyin.
4. Tütün ürünlerini bırakın.
5. Hekiminizin önerdiği aralıklarla kontrole gelin.

Seansların nasıl ilerlediğini [Diş Beyazlatma Nasıl Yapılır?](/blog/dis-beyazlatma-nasil-yapilir) yazımızda anlattık.
    `.trim(),
    faqs: [
      {
        question: "Beyazlatma sonrası dişler yeniden sararır mı?",
        answer:
          "Zamanla renk bir miktar geri dönebilir. Bu süre beslenme, tütün kullanımı ve ağız bakımına göre değişir.",
      },
      {
        question: "Fırçaladığım halde dişlerim neden sarı?",
        answer:
          "Doğal diş renginiz, yaş veya içten gelen renk değişikliği neden olabilir. Fırçalama yalnızca yüzeydeki birikimi temizler.",
      },
    ],
    sources: [
      {
        title: "Tooth Discoloration: Causes & Treatment",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/symptoms/10958-tooth-discoloration",
      },
    ],
  },
  {
    slug: "yetiskinlerde-ortodonti",
    title: "Yetişkinlerde Ortodonti: 30, 40 Yaşından Sonra Diş Teli",
    excerpt:
      "Yetişkinlikte diş teli veya şeffaf plak takılır mı? Yaş sınırı, diş eti sağlığının önemi, çocuklardan farkları ve görünmeyen seçenekler.",
    date: "2026-12-22",
    readTime: "4 dk",
    category: "Ortodonti",
    serviceSlug: "ortodonti",
    whatsappMessage: "Merhaba, yetişkin ortodonti tedavisi için muayene randevusu almak istiyorum.",
    content: `
Kısa cevap: Ortodontik tedavi için üst yaş sınırı yoktur. Belirleyici olan yaş değil, dişlerin, diş etinin ve kemik desteğinin sağlığıdır. Yetişkinlerde tel ve şeffaf plak kullanılabilir; çene büyümesi tamamlandığı için bazı iskeletsel sorunlarda ek tedavi gerekebilir.

## Yetişkin tedavisi çocuklardan neden farklı?

- **Büyüme tamamlanmıştır:** Çene kemiği yönlendirilemez; belirgin iskeletsel sorunlarda cerrahi destek konuşulabilir.
- **Hareket daha yavaş olabilir:** Süre vakanın zorluğuna göre değişir.
- **Mevcut tedaviler vardır:** Kaplama, köprü, implant veya eksik dişler plana dahil edilir.
- **Diş eti öne çıkar:** Aktif diş eti hastalığı tedavi edilmeden dişler hareket ettirilmez.

## Hangi seçenekler var?

- **Şeffaf plak:** Çıkarılabilir ve az fark edilir; başarısı düzenli takmaya bağlıdır. Ayrıntılar [Şeffaf Plak Tedavisi](/hizmetler/seffaf-plak-tedavisi) sayfamızda.
- **Porselen (seramik) braket:** Diş renginde olduğu için metal kadar dikkat çekmez.
- **Metal braket:** Geniş bir vaka grubunda kullanılır.

Hangi seçeneğin sunulabileceği muayenede netleşir. İki ana yöntemi [Şeffaf Plak mı Tel mi?](/blog/seffaf-plak-mi-tel-mi) yazımızda karşılaştırdık.

## Yalnızca estetik için mi yapılır?

Hayır. Çapraşık dişlerin arasını temizlemek zordur; kapanış bozuklukları da bazı dişlere fazla yük bindirebilir. İmplant veya köprü öncesinde, boşluğa doğru eğilmiş dişleri dikleştirmek için de ortodonti gerekebilir.

## Kaplamadan önce ortodonti düşünülmeli mi?

Çapraşıklık belirginse evet, konuşulmalıdır. Dişleri önce hizalamak, [gülüş tasarımında](/hizmetler/gulus-tasarimi) gereken aşındırmayı azaltabilir. Bazı hastalar hizalama sonrasında kaplamaya hiç ihtiyaç duymayabilir.

> İmplantlar ortodontiyle hareket ettirilemez. Hem implant hem ortodonti gerekiyorsa sıralama baştan planlanmalıdır.

## Tedavi ne kadar sürer?

Hafif düzensizlikler aylar içinde düzelebilirken kapsamlı tedaviler yaklaşık iki yılı bulabilir. Tedavi bitince dişlerin geri kaymaması için pekiştirme apareyi kullanılır.

## İlk muayenede ne yapılır?

1. Diş ve diş eti sağlığı kontrol edilir.
2. Röntgen ve ölçü ile dizilim ve kapanış incelenir.
3. Uygun seçenekler, süreleri ve sınırlarıyla anlatılır.
4. Önce yapılması gereken dolgu veya diş eti tedavisi varsa belirlenir.

Genel bilgi için [Ortodonti](/hizmetler/ortodonti) sayfamıza bakabilirsiniz.
    `.trim(),
    faqs: [
      {
        question: "50 yaşında diş teli takılır mı?",
        answer:
          "Diş, diş eti ve kemik desteği uygunsa takılabilir. Yaş tek başına engel değildir.",
      },
      {
        question: "Ağzımda implant varken ortodonti yapılabilir mi?",
        answer:
          "İmplant hareket ettirilemez, ancak çevresindeki doğal dişler için plan yapılabilir. Karar implantın konumuna göre verilir.",
      },
    ],
    sources: [
      {
        title: "1 in 3 Orthodontic Patients is an Adult",
        publisher: "American Association of Orthodontists",
        url: "https://aaoinfo.org/blog/number-of-adults-seeing-an-orthodontist-is-at-an-all-time-high/",
      },
      {
        title: "Dental Braces: Types, Uses, Care",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/treatments/24601-teeth-braces",
      },
    ],
  },
  {
    slug: "yirmilik-dis-cekilmeli-mi",
    title: "Yirmilik Diş Çekilmeli mi? Hangi Durumda Beklenebilir",
    excerpt:
      "Her yirmilik diş çekilmez. Çekim gerektiren durumlar, gömülü ama sorunsuz dişlerde takip ve tekrarlayan diş eti iltihabında ne yapılacağı.",
    date: "2026-12-22",
    readTime: "3 dk",
    category: "Ağız Cerrahisi",
    serviceSlug: "agiz-dis-cene-cerrahisi",
    whatsappMessage: "Merhaba, yirmilik dişim için muayene randevusu almak istiyorum.",
    content: `
Kısa cevap: Her yirmilik dişin çekilmesi gerekmez. Ağrı, tekrarlayan iltihap, onarılamayan çürük, kist veya komşu dişe zarar varsa çekim önerilir. Gömülü olsa bile sorun yaratmayan dişler düzenli kontrolle takip edilebilir.

## Hangi durumlarda çekim önerilir?

- Dolguyla onarılamayan çürük
- Apse veya tedavi edilemeyen kök ucu iltihabı
- Diş çevresinde tekrarlayan diş eti iltihabı (perikoronit)
- Dişin çevresinde kist
- Komşu ikinci azı dişinde çürük veya kemik kaybı

## Sorunsuz gömülü diş çekilir mi?

İngiltere'nin sağlık otoritesi NICE, hastalık bulgusu olmayan gömülü yirmilik dişlerin önlem amacıyla rutin çekilmesini önermez; çünkü cerrahinin kendi riskleri vardır ve rutin çekimin yarar sağladığı gösterilmemiştir. Ülkeler ve hekimler arasında yaklaşım farkları olabilir. Karar, dişin konumu ve sizin risklerinize göre verilir.

## Bir kez iltihaplandı, hemen çekilmeli mi?

Aynı rehbere göre, çok şiddetli değilse ilk perikoronit atağı tek başına çekim nedeni sayılmaz. İkinci ve sonraki ataklarda çekim uygun görülür. İlk atakta bölge temizlenir ve bakım önerilir.

> Ağzınızı açmakta zorlanıyor, yutkunurken güçlük çekiyor veya ateşiniz varsa beklemeyin; enfeksiyon yayılıyor olabilir.

## Yirmilik dişler çapraşıklık yapar mı?

Yaygın bir inanıştır, ancak ön dişlerdeki çapraşıklığın tek nedeni olarak gösterilemez. Dişler yaşla birlikte de yer değiştirebilir. Yalnızca çapraşıklığı önlemek için çekim kararı vermeden önce ortodontik değerlendirme daha doğrudur.

## Karar nasıl verilir?

1. Ağız içi muayenede dişin ne kadar sürdüğüne ve diş etine bakılır.
2. Panoramik röntgenle konumu ve köklerin sinire yakınlığı incelenir.
3. Kök sinire çok yakın görünüyorsa görüntüleme merkezinde tomografi istenebilir.
4. Çekim ve takip seçenekleri, riskleriyle birlikte konuşulur.

## Çekim kararı verildiyse

İşlem lokal anestezi altında yapılır. Sonraki günlerde şişlik ve beslenme için [Yirmilik Diş Çekimi Sonrası](/blog/yirmilik-dis-cekimi-sonrasi) yazımızı, cerrahi süreç için [Ağız, Diş ve Çene Cerrahisi](/hizmetler/agiz-dis-cene-cerrahisi) sayfamızı okuyabilirsiniz.
    `.trim(),
    faqs: [
      {
        question: "Yirmilik dişim ağrımıyor, kontrol gerekir mi?",
        answer:
          "Evet. Çürük veya komşu dişteki hasar başlangıçta ağrı yapmayabilir. Düzenli muayene ve gerektiğinde röntgenle takip edilir.",
      },
      {
        question: "Dört yirmilik diş aynı anda çekilir mi?",
        answer:
          "Bazı durumlarda mümkündür. Ancak yalnızca çekilmesi gereken dişler plana alınır; seans sayısı dişlerin konumuna ve genel sağlığa göre belirlenir.",
      },
    ],
    sources: [
      {
        title: "Guidance on the extraction of wisdom teeth (TA1)",
        publisher: "NICE",
        url: "https://www.nice.org.uk/guidance/ta1/chapter/1-guidance",
      },
    ],
  },
  {
    slug: "hamilelikte-dis-tedavisi",
    title: "Hamilelikte Diş Tedavisi Yapılır mı? Röntgen ve Anestezi",
    excerpt:
      "Hamilelikte dolgu, kanal tedavisi, diş çekimi, röntgen ve lokal anestezi güvenli mi? Hangi işlemler ertelenir, hangi durumda beklenmemeli?",
    date: "2026-12-22",
    readTime: "4 dk",
    category: "Genel Diş Sağlığı",
    whatsappMessage: "Merhaba, hamileyim ve diş muayenesi için bilgi almak istiyorum.",
    content: `
Kısa cevap: Evet, gerekli diş tedavileri hamilelikte yapılabilir. Amerikan Kadın Doğum Uzmanları Birliği (ACOG), koruyucu önlemlerle çekilen diş röntgenini ve lokal anesteziyi hamilelikte güvenli kabul eder; çekim, kanal tedavisi ve dolgunun da herhangi bir dönemde yapılabileceğini belirtir. Estetik işlemler ise genellikle doğum sonrasına bırakılır.

## En uygun dönem hangisi?

Acil olmayan işlemlerde ikinci üç aylık dönem çoğu anne adayı için daha rahattır. İlk aylarda bulantı, son aylarda ise uzun süre sırtüstü yatmak zorlayıcı olabilir. Ağrı veya enfeksiyon varsa uygun ay beklenmez.

## Hangi işlemler yapılabilir, hangileri ertelenir?

- **Yapılabilir:** Muayene, diş taşı temizliği, dolgu, gerekli kanal tedavisi ve çekim
- **Genellikle ertelenir:** [Diş beyazlatma](/hizmetler/dis-beyazlatma), lamina ve acil olmayan [implant](/hizmetler/implant-tedavisi) gibi planlı işlemler

## Diş röntgeni bebeğe zarar verir mi?

Diş röntgeninde ışın ağız bölgesine yöneltilir ve doz düşüktür. Yine de yalnızca tanı için gerektiğinde çekilir ve koruyucu önlem alınır. Hamile olduğunuzu veya olabileceğinizi işlemden önce mutlaka söyleyin.

## Diş ağrısını doğuma kadar ertelemek doğru mu?

Hayır. Tedavi edilmeyen çürük ve enfeksiyon ilerleyebilir, daha kapsamlı bir işlem gerekebilir.

> Hekiminize danışmadan ağrı kesici veya antibiyotik kullanmayın. Yüzde şişlik ve ateş varsa aynı gün başvurun.

## Hamilelikte diş etleri neden kanar?

Hormonal değişiklikler diş etini plağa karşı daha duyarlı hale getirir; kızarma, şişme ve kanama artabilir. Fırçalamayı bırakmak sorunu büyütür. Yumuşak fırçayla devam edin ve kontrol için randevu alın. Diğer nedenleri [Diş Eti Kanaması Neden Olur?](/blog/dis-eti-kanamasi-neden-olur) yazımızda bulabilirsiniz.

## Bulantı dişlere zarar verir mi?

Sık kusmada mide asidi mineyi yumuşatabilir. Hemen fırçalamak yerine ağzınızı suyla çalkalayın ve fırçalamak için bir süre bekleyin.

## Randevuya gelirken

1. Hamileliğinizin kaçıncı haftasında olduğunuzu söyleyin.
2. Kullandığınız ilaç ve takviyelerin listesini getirin.
3. Riskli gebelik veya tansiyon sorunu varsa kadın doğum hekiminizin görüşünü alın.
4. Uzun süre sırtüstü yatmak rahatsız ederse mola isteyin.

Hamilelik planlıyorsanız kontrolü öncesinde yaptırmak, olası tedavileri daha rahat bir döneme yerleştirir.
    `.trim(),
    faqs: [
      {
        question: "Hamileyken diş çektirilir mi?",
        answer:
          "Gerekliyse evet. Çekim hamileliğin herhangi bir döneminde yapılabilir; acil değilse çoğu zaman ikinci üç aylık dönem tercih edilir.",
      },
      {
        question: "Hamilelikte lokal anestezi yapılır mı?",
        answer:
          "ACOG, diş tedavisinde kullanılan lidokain içeren lokal anesteziyi hamilelikte güvenli kabul eder. Doz ve ilaç seçimini hekim yapar.",
      },
    ],
    sources: [
      {
        title: "Oral Health Care During Pregnancy and Through the Lifespan",
        publisher: "American College of Obstetricians and Gynecologists (ACOG)",
        url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2013/08/oral-health-care-during-pregnancy-and-through-the-lifespan",
      },
      {
        title: "Pregnancy",
        publisher: "American Dental Association",
        url: "https://www.ada.org/resources/ada-library/oral-health-topics/pregnancy",
      },
    ],
  },
  {
    slug: "sut-disi-curugu-tedavi-edilmeli-mi",
    title: "Süt Dişi Çürüğü Tedavi Edilmeli mi? İlk Muayene Ne Zaman",
    excerpt:
      "Süt dişi nasılsa düşecek diye beklemek doğru mu? Çürüğün etkileri, tedavi seçenekleri ve çocuğun ilk diş hekimi muayenesi için önerilen zaman.",
    date: "2026-12-22",
    readTime: "4 dk",
    category: "Çocuk Diş Sağlığı",
    serviceSlug: "cocuk-dis-hekimligi",
    whatsappMessage: "Merhaba, çocuğum için diş muayenesi randevusu almak istiyorum.",
    content: `
Kısa cevap: Evet, süt dişindeki çürük değerlendirilmeli ve gerekiyorsa tedavi edilmelidir. Çürük ağrı ve enfeksiyona yol açabilir; erken diş kaybı kalıcı dişlerin yerini daraltabilir. Amerikan Çocuk Diş Hekimliği Akademisi (AAPD), ilk muayeneyi ilk diş çıktıktan sonraki altı ay içinde, en geç bir yaşında önerir.

## Nasılsa düşecek, neden tedavi edilsin?

- Arka süt dişlerinin bir kısmı 10–12 yaşına kadar ağızda kalır.
- Ağrı, çocuğun yemesini ve uykusunu bozabilir.
- Enfeksiyon, alttan gelen kalıcı dişi etkileyebilir.
- Süt dişleri kalıcı dişlere yer tutar; erken kayıpta dişler bu boşluğa kayabilir.

## Çürüğü nasıl fark edersiniz?

- Diş eti kenarında mat beyaz çizgi veya leke
- Kahverengi ya da siyah nokta
- Soğuk veya tatlıda şikâyet
- Yemeği tek tarafta çiğneme

Küçük çocuklar ağrının yerini anlatamayabilir; diş çıkarma huzursuzluğuyla karışabilir. Bu yüzden düzenli muayene önemlidir.

## Tedavi seçenekleri nelerdir?

- **Başlangıç lekesi:** Florür uygulaması, beslenme ve fırçalama düzeni
- **Küçük ve orta çürük:** Dolgu
- **Derin çürük:** Süt dişine uygun kanal tedavisi
- **Kurtarılamayan diş:** Çekim ve gerekiyorsa yer tutucu

> Yanakta şişlik, ateş veya diş etinde iltihaplı kabarcık varsa beklemeden diş hekimine başvurun.

## Evde ne yapılabilir?

1. İlk dişle birlikte günde iki kez fırçalamaya başlayın.
2. Üç yaşına kadar pirinç tanesi, 3–6 yaş arasında bezelye tanesi kadar florürlü macun kullanın.
3. Süt veya meyve suyu dolu biberonla uyutmayın.
4. Şekerli atıştırmaları gün içine yaymayın.
5. Fırçalamayı küçük yaşlarda siz tamamlayın.

Daha fazlası için [Çocuklarda Diş Çürüğü Nasıl Önlenir?](/blog/cocuklarda-dis-curugu-nasil-onlenir) yazımıza bakabilirsiniz.

## Çocuğu ilk muayeneye nasıl hazırlamalı?

Ağrı başlamadan yapılan kısa bir tanışma ziyareti çoğu çocuk için daha kolaydır. "Hiç acımayacak" veya "iğne yok" gibi sözler vermeyin; bu kelimeler korkuyu akla getirebilir. "Dişlerini sayacaklar" demek yeterlidir. Diş hekimini ceza olarak kullanmayın.

Muayene ve koruyucu uygulamalar için [Çocuk Diş Hekimliği](/hizmetler/cocuk-dis-hekimligi) sayfamızı inceleyebilirsiniz.
    `.trim(),
    faqs: [
      {
        question: "Süt dişine dolgu yapılır mı?",
        answer:
          "Evet. Dişin düşme zamanına, çürüğün derinliğine ve çocuğun uyumuna göre dolgu önerilebilir.",
      },
      {
        question: "Süt dişi erken çekilirse ne olur?",
        answer:
          "Komşu dişler boşluğa kayarak kalıcı dişin yerini daraltabilir. Gerekirse yer tutucu yapılır.",
      },
    ],
    sources: [
      {
        title: "Parents' Frequently Asked Questions",
        publisher: "American Academy of Pediatric Dentistry (AAPD)",
        url: "https://www.aapd.org/resources/parent/faq/",
      },
    ],
  },
  {
    slug: "implant-cevresi-iltihabi",
    title: "İmplant Çevresi İltihabı: Belirtileri, Nedenleri ve Tedavisi",
    excerpt:
      "İmplant çevresinde kanama, şişlik veya kötü tat neyin işareti? Mukozit ile peri-implantitis farkı, risk etkenleri ve implantı korumanın yolları.",
    date: "2026-12-22",
    readTime: "4 dk",
    category: "İmplant",
    serviceSlug: "implant-tedavisi",
    whatsappMessage: "Merhaba, implantımın çevresinde şikâyetim var. Kontrol randevusu almak istiyorum.",
    content: `
Kısa cevap: İmplant çürümez, ancak çevresindeki diş eti ve kemik iltihaplanabilir. Yalnızca diş etini tutan ilk aşamaya peri-implant mukozit denir ve genellikle cerrahi gerekmeden tedavi edilebilir. Kemik kaybı başladığında durum peri-implantitis adını alır ve tedavisi zorlaşır. Kanama ilk uyarıdır, beklenmemelidir.

## Belirtileri nelerdir?

- Fırçalarken veya ara yüz temizliğinde kanama
- Diş etinde kızarıklık ve şişlik
- Kötü tat, kötü koku veya iltihap akıntısı
- Diş etinin çekilmesi, implant yüzeyinin görünmesi
- İmplantta veya üzerindeki dişte sallanma

Ağrı çoğu zaman geç ortaya çıkar. Sallanma her zaman implantın kaybedildiği anlamına gelmez; üstteki vida gevşemiş de olabilir. Her iki durumda da kontrol gerekir.

## Neden olur?

Temel neden, implant yüzeyinde biriken bakteri plağıdır. Şu etkenler riski artırabilir:

- Yetersiz ağız bakımı ve aksatılan kontroller
- Geçirilmiş veya aktif diş eti hastalığı
- Sigara
- Kontrolsüz diyabet

Diyabet ve sigaranın etkisini [Şeker Hastaları İmplant Yaptırabilir mi?](/blog/seker-hastasi-implant-yaptirabilir-mi) yazımızda ele aldık.

## Tedavi nasıl yapılır?

- **Mukozit:** İmplant çevresi profesyonel olarak temizlenir, ev bakımı düzenlenir ve iyileşme takip edilir.
- **Peri-implantitis:** Temizliğe ek olarak çoğu zaman cerrahi gerekir. Sonuç kemik kaybının miktarına bağlıdır ve her implant korunamayabilir.

> İmplant çevresinde iltihap akıntısı, artan şişlik veya sallanma varsa kontrol randevunuzu beklemeden kliniğinizi arayın.

## İmplantı korumak için ne yapmalı?

1. Diş eti kenarını günde iki kez yumuşak fırçayla temizleyin.
2. Size uygun boyda ara yüz fırçasını her gün kullanın.
3. Sigara kullanıyorsanız bırakmak için destek alın.
4. Şikâyetiniz olmasa da kontrollere gelin. Avrupa Periodontoloji Federasyonu yılda en az iki kez profesyonel temizlik önerir.

## İmplantım başka klinikte yapıldı, kontrol ettirebilir miyim?

Evet. Varsa implant pasaportunuzu, markasını gösteren belgeyi ve eski röntgenlerinizi getirin. Marka bilgisi, uygun parçanın bulunması için önemlidir.

Yeni implant yaptırdıysanız ilk dönem için [İmplant Sonrası Bakım](/blog/implant-sonrasi-bakim) yazımıza, tedavinin geneli için [İmplant Tedavisi](/hizmetler/implant-tedavisi) sayfamıza bakabilirsiniz.
    `.trim(),
    faqs: [
      {
        question: "İltihaplanan implant çıkarılır mı?",
        answer:
          "Her zaman değil. Erken aşamada tedaviyle korunabilir. İleri kemik kaybı veya implantın kendisinde sallanma varsa çıkarılması gerekebilir.",
      },
      {
        question: "İmplant çevresi kanıyorsa fırçalamayı bırakmalı mıyım?",
        answer:
          "Hayır. Plak birikimi iltihabı artırır. Yumuşak fırçayla nazikçe devam edin ve kontrol için randevu alın.",
      },
    ],
    sources: [
      {
        title: "Peri-implant diseases",
        publisher: "European Federation of Periodontology",
        url: "https://www.efp.org/for-patients/dental-implants/peri-implant-diseases/",
      },
      {
        title: "Peri-implantitis",
        publisher: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/29926957/",
      },
    ],
  },
];
