import type { ToolFAQ } from "./tools";

export interface LocalizedToolCopy {
  howTo: string[];
  faq: ToolFAQ[];
}

interface LocaleFrame {
  uploadStep: (name: string) => string;
  downloadStep: (name: string) => string;
  privacyFaq: ToolFAQ;
}

const LOCALE_FRAMES: Record<string, LocaleFrame> = {
  es: {
    uploadStep: (name) => `Sube o arrastra tus archivos al editor de ${name}.`,
    downloadStep: (name) => `Haz clic en "${name}" y descarga tu archivo al instante.`,
    privacyFaq: {
      question: "¿Mis archivos se suben a servidores externos?",
      answer: "No. Todo el procesamiento se realiza localmente en tu navegador con WebAssembly, garantizando privacidad total.",
    },
  },
  fr: {
    uploadStep: (name) => `Importez ou glissez vos fichiers dans l'outil ${name}.`,
    downloadStep: (name) => `Cliquez sur « ${name} » et téléchargez votre document instantanément.`,
    privacyFaq: {
      question: "Mes fichiers sont-ils envoyés sur un serveur ?",
      answer: "Non. Le traitement s'effectue à 100 % localement dans votre navigateur via WebAssembly, sans aucun envoi en ligne.",
    },
  },
  id: {
    uploadStep: (name) => `Unggah atau seret file Anda ke alat ${name}.`,
    downloadStep: (name) => `Klik "${name}" dan unduh hasilnya langsung ke perangkat Anda.`,
    privacyFaq: {
      question: "Apakah file saya diunggah ke server cloud?",
      answer: "Tidak. Semua proses berjalan 100% secara lokal di browser Anda menggunakan WebAssembly sehingga file Anda tetap aman.",
    },
  },
  "pt-BR": {
    uploadStep: (name) => `Envie ou arraste seus arquivos para a ferramenta ${name}.`,
    downloadStep: (name) => `Clique em "${name}" e baixe seu documento processado na hora.`,
    privacyFaq: {
      question: "Meus arquivos são enviados para a nuvem?",
      answer: "Não. Todo o processamento ocorre localmente no seu navegador via WebAssembly, sem envio de dados para servidores.",
    },
  },
  hi: {
    uploadStep: (name) => `${name} टूल में अपनी PDF या इमेज फ़ाइल अपलोड करें।`,
    downloadStep: (name) => `'${name}' पर क्लिक करें और तैयार फ़ाइल तुरंत डाउनलोड करें।`,
    privacyFaq: {
      question: "क्या मेरी फ़ाइलें किसी सर्वर पर अपलोड होती हैं?",
      answer: "नहीं। सारी प्रोसेसिंग WebAssembly की मदद से सीधे आपके ब्राउज़र में होती है, जिससे 100% गोपनीयता बनी रहती है।",
    },
  },
  vi: {
    uploadStep: (name) => `Tải lên hoặc kéo thả tệp của bạn vào công cụ ${name}.`,
    downloadStep: (name) => `Nhấn "${name}" và tải tệp kết quả về máy ngay lập tức.`,
    privacyFaq: {
      question: "Tệp của tôi có bị tải lên máy chủ từ xa không?",
      answer: "Không. Toàn bộ quá trình xử lý diễn ra trực tiếp trên trình duyệt bằng WebAssembly, đảm bảo an toàn tuyệt đối.",
    },
  },
  ru: {
    uploadStep: (name) => `Загрузите или перетащите PDF-документы в инструмент «${name}».`,
    downloadStep: (name) => `Нажмите «${name}» и сразу скачайте готовый файл.`,
    privacyFaq: {
      question: "Загружаются ли мои файлы на внешние серверы?",
      answer: "Нет. Вся обработка выполняется локально в вашем браузере с помощью WebAssembly без передачи данных по сети.",
    },
  },
  ar: {
    uploadStep: (name) => `ارفع أو اسحب ملفات PDF الخاصة بك إلى أداة ${name}.`,
    downloadStep: (name) => `انقر على "${name}" وقم بتحميل الملف الناتج فورًا على جهازك.`,
    privacyFaq: {
      question: "هل يتم رفع ملفاتي إلى خوادم خارجية؟",
      answer: "لا. تتم جميع عمليات المعالجة محليًا داخل متصفحك عبر WebAssembly لضمان الخصوصية الكاملة دون مغادرة ملفاتك لجهازك.",
    },
  },
  ja: {
    uploadStep: (name) => `対象のPDFファイルを「${name}」ツールにアップロードまたはドラッグします。`,
    downloadStep: (name) => `「${name}」をクリックし、処理されたPDFをすぐにダウンロードします。`,
    privacyFaq: {
      question: "ファイルは外部サーバーに送信・保存されますか？",
      answer: "いいえ。すべての処理はWebAssemblyによってブラウザ内で完結するため、ファイルが外部へ送信されることはありません。",
    },
  },
  tr: {
    uploadStep: (name) => `PDF dosyalarınızı ${name} aracına yükleyin veya sürükleyip bırakın.`,
    downloadStep: (name) => `"${name}" düğmesine tıklayın ve hazırlanan dosyayı anında indirin.`,
    privacyFaq: {
      question: "Dosyalarım harici sunuculara yükleniyor mu?",
      answer: "Hayır. Tüm işlemler WebAssembly ile doğrudan tarayıcınızda yerel olarak yapılır ve dosyalarınız cihazınızdan çıkmaz.",
    },
  },
  de: {
    uploadStep: (name) => `Laden Sie Ihre PDF-Dateien hoch oder ziehen Sie sie in „${name}“.`,
    downloadStep: (name) => `Klicken Sie auf „${name}“ und laden Sie das fertige Dokument direkt herunter.`,
    privacyFaq: {
      question: "Werden meine Dateien auf einen Server hochgeladen?",
      answer: "Nein. Die gesamte Verarbeitung läuft über WebAssembly lokal in Ihrem Browser – Ihre Dokumente bleiben privat.",
    },
  },
};

const ACTION_AND_FAQ_BY_TOOL: Record<
  string,
  Record<string, { step2: string; faq: ToolFAQ }>
> = {
  "merge-pdf": {
    es: {
      step2: "Ordena los documentos PDF o páginas arrastrándolos en la secuencia exacta que desees.",
      faq: {
        question: "¿Se mantiene la calidad original al unir PDF?",
        answer: "Sí. Unir PDF conserva intactos el texto vectorial, las fuentes y la resolución de las imágenes originales.",
      },
    },
    fr: {
      step2: "Réorganisez vos documents PDF par glisser-déposer dans l'ordre exact souhaité.",
      faq: {
        question: "La qualité des fichiers est-elle préservée après la fusion ?",
        answer: "Oui, la fusion de PDF conserve sans perte les polices, les graphiques vectoriels et les images d'origine.",
      },
    },
    id: {
      step2: "Atur urutan file PDF dengan menggeser posisi dokumen sesuai kebutuhan Anda.",
      faq: {
        question: "Apakah kualitas dokumen menurun saat digabungkan?",
        answer: "Tidak. Semua teks vektor, font, dan resolusi gambar asli tetap dipertahankan 100% utuh.",
      },
    },
    "pt-BR": {
      step2: "Reorganize a ordem dos arquivos PDF arrastando cada documento para a posição desejada.",
      faq: {
        question: "Os arquivos perdem qualidade ao serem juntados?",
        answer: "Não. A fusão preserva integralmente a nitidez das fontes, vetores e imagens dos documentos originais.",
      },
    },
    hi: {
      step2: "ड्रैग और ड्रॉप करके अपनी पसंद के क्रम में PDF फ़ाइलों को व्यवस्थित करें।",
      faq: {
        question: "क्या PDF जोड़ने पर फ़ाइल की क्वालिटी कम होती है?",
        answer: "नहीं, यह टूल मूल फ़ॉन्ट, टेक्स्ट और इमेज की स्पष्टता को 100% सुरक्षित रखता है।",
      },
    },
    vi: {
      step2: "Kéo thả để sắp xếp thứ tự các tệp PDF theo đúng trình tự bạn muốn.",
      faq: {
        question: "Gộp nhiều file PDF có làm giảm chất lượng chữ hoặc ảnh không?",
        answer: "Không. Tài liệu sau khi gộp giữ nguyên toàn bộ độ nét chữ, phông chữ và hình ảnh gốc.",
      },
    },
    ru: {
      step2: "Расположите PDF-файлы в нужном порядке простым перетаскиванием.",
      faq: {
        question: "Сохраняется ли исходное качество при объединении PDF?",
        answer: "Да, шрифты, векторная графика и разрешение изображений переносятся без потерь и сжатия.",
      },
    },
    ar: {
      step2: "رتب ملفات PDF بالسحب والإفلات حسب التسلسل المطلوب.",
      faq: {
        question: "هل تتأثر جودة النصوص والصور عند دمج ملفات PDF؟",
        answer: "لا، يتم الحفاظ على النصوص والخطوط ودقة الصور الأصلية بالكامل دون أي فقدان للجودة.",
      },
    },
    ja: {
      step2: "ドラッグ＆ドロップで結合したい順番にPDFファイルを並べ替えます。",
      faq: {
        question: "PDFを結合すると画質や文字の鮮明さは劣化しますか？",
        answer: "いいえ、元のベクター文字、フォント、画像解像度を損なうことなくそのまま結合できます。",
      },
    },
    tr: {
      step2: "Belgeleri sürükleyip bırakarak istediğiniz birleştirme sırasına göre düzenleyin.",
      faq: {
        question: "PDF birleştirme sırasında yazı veya görsel kalitesi düşer mi?",
        answer: "Hayır. Orijinal yazı tipleri, vektör çizimler ve görsel çözünürlüğü kayıpsız olarak korunur.",
      },
    },
    de: {
      step2: "Ordnen Sie die hochgeladenen PDF-Dateien per Drag-and-Drop in der gewünschten Reihenfolge an.",
      faq: {
        question: "Bleibt die ursprüngliche Qualität beim Zusammenfügen erhalten?",
        answer: "Ja. Schriften, Vektorgrafiken und Bildauflösungen werden verlustfrei in das neue PDF übernommen.",
      },
    },
  },
  "split-pdf": {
    es: {
      step2: "Elige los rangos de páginas o selecciona extraer cada página en un archivo separado.",
      faq: {
        question: "¿Puedo extraer un rango específico o páginas sueltas?",
        answer: "Sí. Puedes especificar rangos personalizados como 1-3, 5 o dividir todas las páginas en un archivo ZIP.",
      },
    },
    fr: {
      step2: "Définissez les plages de pages à extraire ou choisissez de séparer chaque page.",
      faq: {
        question: "Puis-je extraire uniquement certaines pages précises ?",
        answer: "Oui. Indiquez des plages personnalisées (ex. 1-4, 7) ou exportez chaque page séparément dans une archive ZIP.",
      },
    },
    id: {
      step2: "Pilih rentang halaman tertentu atau pisahkan setiap halaman menjadi file PDF mandiri.",
      faq: {
        question: "Bisakah saya hanya mengambil halaman tertentu dari PDF?",
        answer: "Ya. Anda dapat memasukkan rentang seperti 1-3, 5 atau mengekstrak seluruh halaman sekaligus dalam ZIP.",
      },
    },
    "pt-BR": {
      step2: "Defina os intervalos de páginas desejados ou separe cada página em um novo PDF.",
      faq: {
        question: "Posso extrair apenas páginas específicas do meu PDF?",
        answer: "Sim. Você pode informar intervalos como 1-3, 6 ou dividir todas as páginas em arquivos individuais.",
      },
    },
    hi: {
      step2: "पेज रेंज (जैसे 1-3, 5) चुनें या प्रत्येक पेज को अलग-अलग PDF फ़ाइल में विभाजित करें।",
      faq: {
        question: "क्या मैं PDF से केवल चुनिंदा पेज निकाल सकता हूँ?",
        answer: "हाँ, आप कस्टम पेज रेंज दे सकते हैं या सभी पेजों को एक साथ अलग फ़ाइलों के रूप में डाउनलोड कर सकते हैं।",
      },
    },
    vi: {
      step2: "Nhập khoảng trang cần tách hoặc chọn tách mỗi trang thành một tệp PDF riêng biệt.",
      faq: {
        question: "Tôi có thể tách riêng một vài trang cụ thể không?",
        answer: "Có. Bạn có thể nhập khoảng trang tùy ý (ví dụ 1-4, 6) hoặc tải toàn bộ các trang tách rời dưới dạng tệp ZIP.",
      },
    },
    ru: {
      step2: "Укажите диапазоны страниц или выберите разделение каждой страницы в отдельный файл.",
      faq: {
        question: "Можно ли извлечь только нужные диапазоны страниц?",
        answer: "Да. Задайте точные номера страниц (например, 1-3, 5) или выгрузите все страницы по отдельности в ZIP-архиве.",
      },
    },
    ar: {
      step2: "حدد نطاقات الصفحات المطلوبة أو اختر فصل كل صفحة إلى ملف PDF مستقل.",
      faq: {
        question: "هل يمكنني استخراج صفحات محددة فقط من المستند؟",
        answer: "نعم، يمكنك إدخال نطاق صفحات مخصص مثل 1-3 أو حفظ كل صفحة كملف منفصل داخل أرشيف ZIP.",
      },
    },
    ja: {
      step2: "抽出したいページ範囲を指定するか、全ページを1ページずつ分割するかを選択します。",
      faq: {
        question: "特定のページ範囲だけを抜き出すことはできますか？",
        answer: "はい、「1-3, 5」のようにページ範囲を指定して抽出したり、全ページをZIPで一括分割したりできます。",
      },
    },
    tr: {
      step2: "Ayırmak istediğiniz sayfa aralıklarını girin veya her sayfayı ayrı bir PDF olarak seçin.",
      faq: {
        question: "Belgeden sadece belirli sayfaları ayırabilir miyim?",
        answer: "Evet. 1-3, 5 gibi özel sayfa aralıkları belirleyebilir veya tüm sayfaları tek tek ZIP paketi olarak indirebilirsiniz.",
      },
    },
  },
  "compress-pdf": {
    es: {
      step2: "Selecciona el nivel de compresión (equilibrado, alto o máximo) según tus necesidades.",
      faq: {
        question: "¿Cuánto reduce el tamaño sin perder legibilidad?",
        answer: "Nuestra compresión inteligente optimiza imágenes y metadatos para reducir el peso hasta un 75 % manteniendo textos nítidos.",
      },
    },
    fr: {
      step2: "Choisissez le taux de compression adapté pour équilibrer poids du fichier et lisibilité.",
      faq: {
        question: "Le texte reste-t-il lisible après la compression ?",
        answer: "Oui. Les polices vectorielles restent parfaitement nettes tandis que les images sont optimisées efficacement.",
      },
    },
    id: {
      step2: "Pilih tingkat kompresi yang diinginkan untuk menyeimbangkan ukuran file dan ketajaman.",
      faq: {
        question: "Seberapa kecil ukuran PDF dapat dikurangi?",
        answer: "Ukuran file bisa turun hingga 75% lebih ringan dengan tetap menjaga teks tetap jelas dan mudah dibaca.",
      },
    },
    "pt-BR": {
      step2: "Escolha o nível de compressão ideal para reduzir o tamanho em MB mantendo boa leitura.",
      faq: {
        question: "A compressão deixa o texto embaçado?",
        answer: "Não. O motor otimiza imagens e estrutura interna mantendo textos vetoriais nítidos e legíveis.",
      },
    },
    hi: {
      step2: "आवश्यकतानुसार कम्प्रेशन स्तर चुनें ताकि फ़ाइल का आकार घटे और क्वालिटी बनी रहे।",
      faq: {
        question: "कम्प्रेस करने के बाद क्या PDF टेक्स्ट साफ दिखाई देगा?",
        answer: "हाँ, हमारा ऑप्टिमाइज़ेशन इंजन अनावश्यक डेटा हटाता है और टेक्स्ट की पठनीयता को स्पष्ट रखता है।",
      },
    },
    vi: {
      step2: "Chọn mức độ nén phù hợp để giảm dung lượng MB mà vẫn giữ độ sắc nét của văn bản.",
      faq: {
        question: "Nén PDF có làm mờ chữ hoặc vỡ ảnh không?",
        answer: "Công cụ tối ưu hóa cấu trúc và hình ảnh thông minh giúp giảm dung lượng tới 75% mà chữ vẫn rõ nét.",
      },
    },
    ru: {
      step2: "Выберите степень сжатия для оптимального баланса между размером файла и качеством.",
      faq: {
        question: "Насколько сильно можно сжать PDF-файл?",
        answer: "Интеллектуальное сжатие уменьшает размер файла до 75%, сохраняя четкость текста и читаемость схем.",
      },
    },
    ar: {
      step2: "اختر مستوى الضغط المناسب لتقليل حجم الملف مع الحفاظ على وضوح النصوص.",
      faq: {
        question: "كم ينخفض حجم ملف PDF دون تشويه الجودة؟",
        answer: "يقوم المحرك الذكي بتقليص حجم الملف بنسبة تصل إلى 75% مع الإبقاء على وضوح النصوص والجداول.",
      },
    },
    ja: {
      step2: "画質とファイルサイズのバランスに合わせて希望の圧縮レベルを選択します。",
      faq: {
        question: "圧縮してもPDF内の文字は鮮明に読めますか？",
        answer: "はい。不要なメタデータや画像を最適化することで、テキストの鮮明さを保ったまま最大75%軽量化できます。",
      },
    },
    tr: {
      step2: "Dosya boyutu ve netlik dengesi için uygun sıkıştırma seviyesini seçin.",
      faq: {
        question: "PDF sıkıştırma sonrasında yazılar bulanıklaşır mı?",
        answer: "Hayır. Akıllı sıkıştırma motoru metin keskinliğini koruyarak dosya boyutunu %75'e kadar küçültür.",
      },
    },
  },
  "compress-pdf-to-200kb": {
    id: {
      step2: "Konfirmasikan target ukuran ketat di bawah 200 KB untuk syarat unggah portal resmi.",
      faq: {
        question: "Apakah ukuran hasil dijamin di bawah 200 KB?",
        answer: "Ya. Algoritma pengurangan ukuran bertahap menyesuaikan resolusi hingga file pasti berada di bawah 200 KB.",
      },
    },
    "pt-BR": {
      step2: "Mantenha o limite automático de 200 KB ativado para compatibilidade com sistemas governamentais.",
      faq: {
        question: "O arquivo final fica garantidamente abaixo de 200 KB?",
        answer: "Sim. O algoritmo calibra a compressão em etapas até garantir que o documento final tenha menos de 200 KB.",
      },
    },
    hi: {
      step2: "UPSC, SSC या सरकारी फॉर्म पोर्टल के लिए 200 KB से कम का लक्ष्य चुनें और प्रोसेस शुरू करें।",
      faq: {
        question: "क्या फ़ाइल का आकार पक्का 200 KB से कम हो जाएगा?",
        answer: "हाँ, हमारा मल्टी-पास इंजन तब तक अनुकूलन करता है जब तक PDF का साइज 200 KB की सीमा से नीचे न आ जाए।",
      },
    },
  },
  "compress-pdf-for-online-form": {
    id: {
      step2: "Pilih preset batas unggahan formulir (200 KB, 100 KB, atau 50 KB) sesuai instruksi situs.",
      faq: {
        question: "Cocokkah untuk portal pendaftaran CPNS, beasiswa, dan kampus?",
        answer: "Sangat cocok. Preset ukuran kami dirancang khusus untuk lolos batas unggahan portal pemerintahan dan akademik.",
      },
    },
    "pt-BR": {
      step2: "Selecione o limite exato exigido pelo edital ou formulário online (200 KB, 100 KB ou 50 KB).",
      faq: {
        question: "Serve para enviar documentos em concursos e processos seletivos?",
        answer: "Sim, os limites predefinidos garantem que certidões, diplomas e formulários sejam aceitos sem erro de tamanho.",
      },
    },
    hi: {
      step2: "ऑनलाइन फॉर्म की आवश्यकता अनुसार सटीक साइज प्रीसेट (< 200 KB, < 100 KB या < 50 KB) चुनें।",
      faq: {
        question: "क्या यह सरकारी नौकरी, कॉलेज एडमिशन और वीज़ा फॉर्म के लिए उपयुक्त है?",
        answer: "जी हाँ, ये प्रीसेट विशेष रूप से सरकारी और परीक्षा पोर्टल्स की सख्त अपलोड सीमा को ध्यान में रखकर बनाए गए हैं।",
      },
    },
  },
  "compress-pdf-to-100kb": {
    id: {
      step2: "Jalankan kompresi target 100 KB khusus untuk ijazah, KTP, dan berkas lamaran.",
      faq: {
        question: "Apakah ijazah dan dokumen masih terbaca pada ukuran 100 KB?",
        answer: "Ya. Kontras dan keterbacaan teks tetap dijaga agar dokumen pindaian jelas diverifikasi petugas.",
      },
    },
    "pt-BR": {
      step2: "Aplique a otimização para 100 KB mantendo textos e carimbos perfeitamente legíveis.",
      faq: {
        question: "Documentos digitalizados continuam legíveis com 100 KB?",
        answer: "Sim. O ajuste preserva a nitidez necessária para leitura de CPF, assinaturas e autenticação em portais.",
      },
    },
    hi: {
      step2: "मार्कशीट, पहचान पत्र और प्रमाणपत्रों के लिए 100 KB लक्ष्य सीमा सेट करें।",
      faq: {
        question: "क्या 100 KB में स्कैन किए गए प्रमाणपत्र साफ पढ़े जा सकेंगे?",
        answer: "हाँ, हमारा टूल टेक्स्ट की स्पष्टता और पठनीयता को बनाए रखते हुए फ़ाइल का साइज 100 KB के अंदर लाता है।",
      },
    },
  },
  "jpg-to-pdf": {
    es: {
      step2: "Ordena tus fotos JPG, PNG o WebP y define la orientación y márgenes de página.",
      faq: {
        question: "¿Qué formatos de imagen puedo convertir a PDF?",
        answer: "Puedes combinar imágenes JPG, JPEG, PNG y WebP en un único documento PDF limpio y listo para imprimir.",
      },
    },
    fr: {
      step2: "Classez vos images JPG ou PNG et sélectionnez le format et l'orientation des pages.",
      faq: {
        question: "Puis-je combiner plusieurs photos dans un seul PDF ?",
        answer: "Oui, ajoutez autant d'images JPG, PNG ou WebP que nécessaire pour créer un seul PDF multi-pages.",
      },
    },
    id: {
      step2: "Atur urutan gambar JPG/PNG serta pilih ukuran kertas (A4, Letter) dan orientasinya.",
      faq: {
        question: "Format gambar apa saja yang didukung?",
        answer: "Mendukung JPG, PNG, dan WebP untuk digabungkan menjadi satu file PDF rapi beresolusi tinggi.",
      },
    },
    "pt-BR": {
      step2: "Ordene as imagens JPG, PNG ou WebP e escolha orientação retrato ou paisagem e margens.",
      faq: {
        question: "Posso juntar várias fotos em um único arquivo PDF?",
        answer: "Sim. Adicione quantas imagens quiser e converta todas em um único PDF organizado.",
      },
    },
    hi: {
      step2: "अपनी JPG, PNG या WebP तस्वीरों का क्रम चुनें और पेज का आकार (A4/Letter) व मार्जिन सेट करें।",
      faq: {
        question: "क्या एक साथ कई तस्वीरों को एक PDF में बदला जा सकता है?",
        answer: "हाँ, आप जितनी चाहें उतनी JPG या PNG इमेज अपलोड करके उन्हें एक क्रमबद्ध PDF फ़ाइल में बदल सकते हैं।",
      },
    },
    vi: {
      step2: "Sắp xếp thứ tự ảnh JPG, PNG, WebP và chọn khổ giấy (A4, Letter) cùng lề trang.",
      faq: {
        question: "Có thể gộp nhiều ảnh thành một tệp PDF duy nhất không?",
        answer: "Có. Bạn có thể chọn nhiều ảnh cùng lúc để tạo thành tài liệu PDF nhiều trang sắc nét.",
      },
    },
  },
  "pdf-to-jpg": {
    es: {
      step2: "Elige la resolución de salida (DPI) para convertir cada página del PDF en imagen JPG.",
      faq: {
        question: "¿Se descargan todas las páginas juntas?",
        answer: "Si el PDF tiene varias páginas, recibirás todas las imágenes JPG ordenadas dentro de un paquete ZIP.",
      },
    },
    fr: {
      step2: "Sélectionnez la qualité d'image souhaitée pour convertir chaque page en JPG.",
      faq: {
        question: "Comment récupérer toutes les images d'un PDF multi-pages ?",
        answer: "Chaque page est convertie en JPG haute définition et regroupée dans un fichier ZIP prêt à télécharger.",
      },
    },
    id: {
      step2: "Pilih kualitas render gambar (standar atau tinggi) untuk tiap halaman PDF.",
      faq: {
        question: "Apakah hasil gambar untuk banyak halaman terpisah?",
        answer: "Setiap halaman diubah menjadi file JPG terpisah beresolusi tinggi dan dikemas rapi dalam satu ZIP.",
      },
    },
    "pt-BR": {
      step2: "Selecione a qualidade de renderização desejada para gerar imagens JPG de cada página.",
      faq: {
        question: "Recebo todas as páginas convertidas de uma só vez?",
        answer: "Sim, documentos com várias páginas geram arquivos JPG individuais compactados em um único ZIP.",
      },
    },
    hi: {
      step2: "प्रत्येक PDF पेज को उच्च गुणवत्ता वाली JPG इमेज में बदलने के लिए आउटपुट रिज़ॉल्यूशन चुनें।",
      faq: {
        question: "कई पेजों वाले PDF की इमेज कैसे डाउनलोड होंगी?",
        answer: "प्रत्येक पेज अलग JPG फ़ाइल में बदल जाएगा और सभी एक सुविधाजनक ZIP पैकेज में डाउनलोड होंगी।",
      },
    },
    vi: {
      step2: "Chọn độ phân giải mong muốn để xuất từng trang PDF sang ảnh JPG sắc nét.",
      faq: {
        question: "Tệp PDF nhiều trang sẽ được tải xuống như thế nào?",
        answer: "Tất cả các trang sau khi chuyển sang JPG độ nét cao sẽ được đóng gói gọn gàng trong một tệp ZIP.",
      },
    },
  },
  "rotate-pdf": {
    es: {
      step2: "Gira páginas individuales o todo el documento 90°, 180° o 270° con vista previa.",
      faq: {
        question: "¿Puedo rotar solo una página torcida sin girar las demás?",
        answer: "Sí. Selecciona únicamente las páginas específicas o aplica el giro global a todo el documento.",
      },
    },
    fr: {
      step2: "Faites pivoter une ou toutes les pages à 90°, 180° ou 270° avec aperçu instantané.",
      faq: {
        question: "Le changement d'orientation est-il enregistré de façon permanente ?",
        answer: "Oui, le PDF téléchargé conserve définitivement la nouvelle orientation dans n'importe quel lecteur.",
      },
    },
    id: {
      step2: "Putar halaman tertentu atau seluruh dokumen 90°, 180°, atau 270° dengan pratinjau.",
      faq: {
        question: "Apakah orientasi halaman tersimpan permanen?",
        answer: "Ya. Setelah diunduh, rotasi halaman tersimpan permanen saat dibuka di pembaca PDF mana pun.",
      },
    },
    "pt-BR": {
      step2: "Gire páginas individuais ou todo o PDF em 90°, 180° ou 270° em tempo real.",
      faq: {
        question: "A rotação fica salva permanentemente no arquivo?",
        answer: "Sim. A nova orientação é gravada diretamente no arquivo PDF para qualquer visualizador.",
      },
    },
    hi: {
      step2: "लाइव प्रीव्यू देखकर किसी एक पेज या पूरे PDF को 90°, 180° या 270° घुमाएँ।",
      faq: {
        question: "क्या घुमाने के बाद पेज की दिशा स्थायी रूप से सेव हो जाती है?",
        answer: "हाँ, डाउनलोड किए गए PDF में सही ओरिएंटेशन स्थायी रूप से सेव रहता है।",
      },
    },
    vi: {
      step2: "Xoay từng trang riêng lẻ hoặc toàn bộ tài liệu PDF 90°, 180° hoặc 270° theo chiều kim đồng hồ.",
      faq: {
        question: "Hướng xoay mới có được lưu vĩnh viễn trong tệp PDF không?",
        answer: "Có. Tệp PDF tải về sẽ giữ cố định góc xoay mới trên mọi trình đọc tài liệu.",
      },
    },
  },
  "add-page-numbers": {
    es: {
      step2: "Elige la posición (encabezado o pie), formato de numeración, fuente y página de inicio.",
      faq: {
        question: "¿Puedo ocultar el número en la portada o iniciar desde un número distinto?",
        answer: "Sí. Puedes personalizar la página de inicio y el formato para adaptarlo a tesis o informes.",
      },
    },
    fr: {
      step2: "Choisissez la position (haut ou bas de page), le format des numéros et le numéro de départ.",
      faq: {
        question: "Puis-je personnaliser le style et l'alignement des numéros ?",
        answer: "Oui, vous pouvez ajuster les marges, l'alignement à gauche/centre/droite et le format de numérotation.",
      },
    },
    id: {
      step2: "Atur posisi nomor halaman (header/footer), perataan, ukuran font, dan nomor awal.",
      faq: {
        question: "Bisakah saya mulai memberi nomor dari halaman kedua atau format khusus?",
        answer: "Ya. Anda dapat menyesuaikan posisi margin, nomor awal, dan format penomoran sesuai standar skripsi atau laporan.",
      },
    },
    "pt-BR": {
      step2: "Defina a posição (cabeçalho ou rodapé), formato dos números, margens e página inicial.",
      faq: {
        question: "Posso escolher onde o número aparece e em qual página começar?",
        answer: "Sim. Você configura livremente o alinhamento, formato (ex: Página X de Y) e número inicial.",
      },
    },
    hi: {
      step2: "पेज नंबर की स्थिति (हेडर/फ़ुटर), स्टाइल, फ़ॉन्ट साइज और शुरुआती संख्या चुनें।",
      faq: {
        question: "क्या हिंदी या अन्य गैर-लैटिन लेबल के साथ भी पेज नंबर जोड़े जा सकते हैं?",
        answer: "हाँ, हमारा कस्टम रेंडरिंग इंजन हिंदी, अंग्रेजी और अन्य भाषाओं के फ़ॉन्ट को बिना किसी त्रुटि के सपोर्ट करता है।",
      },
    },
    vi: {
      step2: "Chọn vị trí (đầu trang hoặc chân trang), căn lề, kích thước chữ và số trang bắt đầu.",
      faq: {
        question: "Công cụ có hỗ trợ chữ tiếng Việt có dấu khi đánh số trang không?",
        answer: "Có. Hệ thống xử lý ký tự Unicode chuẩn xác, hiển thị đầy đủ dấu tiếng Việt như 'Trang 1/10'.",
      },
    },
  },
  "unlock-pdf": {
    es: {
      step2: "Introduce la contraseña actual del documento si el archivo tiene cifrado de apertura.",
      faq: {
        question: "¿Qué restricciones se eliminan al desbloquear un PDF?",
        answer: "Se quitan las contraseñas de apertura y restricciones de impresión, copia o edición para uso libre.",
      },
    },
    fr: {
      step2: "Saisissez le mot de passe actuel si le PDF est protégé à l'ouverture.",
      faq: {
        question: "Le déverrouillage fonctionne-t-il pour la protection d'impression et d'édition ?",
        answer: "Oui, une fois autorisé, le fichier généré est totalement libre de restrictions et de mot de passe.",
      },
    },
    id: {
      step2: "Masukkan kata sandi saat ini jika dokumen memiliki proteksi pembukaan.",
      faq: {
        question: "Apakah kata sandi pembatas cetak dan salin juga ikut dihapus?",
        answer: "Ya. Dokumen hasil akan bebas dari proteksi kata sandi sehingga mudah dicetak, disalin, dan diedit.",
      },
    },
    "pt-BR": {
      step2: "Informe a senha atual do documento (quando exigida para abertura) para remover a trava.",
      faq: {
        question: "É seguro digitar a senha do meu documento aqui?",
        answer: "Totalmente seguro. A senha e o arquivo são processados exclusivamente na memória do seu navegador.",
      },
    },
    hi: {
      step2: "यदि दस्तावेज़ खोलने के लिए पासवर्ड आवश्यक है, तो वर्तमान पासवर्ड दर्ज करें।",
      faq: {
        question: "क्या मेरा पासवर्ड कहीं स्टोर या सेव किया जाता है?",
        answer: "बिल्कुल नहीं। पासवर्ड हटाने की पूरी प्रक्रिया केवल आपके डिवाइस के ब्राउज़र में ही होती है।",
      },
    },
    vi: {
      step2: "Nhập mật khẩu hiện tại (nếu tệp yêu cầu mật khẩu khi mở) để gỡ bỏ khóa bảo mật.",
      faq: {
        question: "Mật khẩu của tôi có bị lưu lại khi sử dụng công cụ không?",
        answer: "Tuyệt đối không. Toàn bộ thao tác giải mã diễn ra ngay trên thiết bị của bạn và không lưu bất kỳ dữ liệu nào.",
      },
    },
  },
  "protect-pdf": {
    es: {
      step2: "Escribe y confirma una contraseña segura para cifrar el contenido del documento.",
      faq: {
        question: "¿Qué nivel de cifrado se aplica al PDF?",
        answer: "Aplicamos cifrado AES de 256 bits, el estándar más seguro utilizado en entornos bancarios y legales.",
      },
    },
    fr: {
      step2: "Saisissez et confirmez un mot de passe robuste pour chiffrer votre document PDF.",
      faq: {
        question: "Quel standard de chiffrement est utilisé ?",
        answer: "Vos PDF sont protégés par un chiffrement AES-256 bits conforme aux exigences de sécurité professionnelles.",
      },
    },
    id: {
      step2: "Masukkan dan konfirmasi kata sandi kuat untuk mengunci file PDF Anda.",
      faq: {
        question: "Seberapa kuat enkripsi yang diterapkan pada PDF?",
        answer: "Kami menggunakan enkripsi standar industri AES-256 bit agar dokumen Anda tidak dapat dibuka tanpa izin.",
      },
    },
    hi: {
      step2: "दस्तावेज़ को लॉक करने के लिए अपना सुरक्षित पासवर्ड टाइप करें और पुष्टि करें।",
      faq: {
        question: "PDF पर किस स्तर का एन्क्रिप्शन लगाया जाता है?",
        answer: "हम उद्योग-मानक AES-256 बिट एन्क्रिप्शन का उपयोग करते हैं जो संवेदनशील दस्तावेज़ों को पूरी सुरक्षा देता है।",
      },
    },
    vi: {
      step2: "Nhập và xác nhận mật khẩu bảo vệ mạnh để mã hóa tệp PDF của bạn.",
      faq: {
        question: "Chuẩn mã hóa được sử dụng có an toàn không?",
        answer: "Tài liệu được mã hóa bằng chuẩn bảo mật AES-256 bit, ngăn chặn hoàn toàn việc truy cập trái phép.",
      },
    },
  },
  "sign-pdf": {
    es: {
      step2: "Dibuja tu firma con el ratón o pantalla táctil, escribe tu nombre o sube una imagen de firma y colócala en la página.",
      faq: {
        question: "¿Puedo ajustar el tamaño y la ubicación de mi firma en cualquier página?",
        answer: "Sí. Arrastra, cambia el tamaño y posiciona tu firma libremente en una o múltiples páginas del PDF.",
      },
    },
    fr: {
      step2: "Dessinez votre signature, saisissez votre nom ou importez une image et placez-la sur la page.",
      faq: {
        question: "Ma signature est-elle intégrée directement dans le PDF ?",
        answer: "Oui, votre signature est fusionnée proprement dans le document pour être visible sur tous les lecteurs.",
      },
    },
    id: {
      step2: "Gambar tanda tangan Anda, ketik nama, atau unggah gambar tanda tangan lalu letakkan di halaman.",
      faq: {
        question: "Bisakah saya mengatur ukuran dan letak tanda tangan di halaman mana saja?",
        answer: "Ya. Anda bebas menggeser dan menyesuaikan ukuran tanda tangan pada halaman mana pun sesuai kebutuhan.",
      },
    },
    "pt-BR": {
      step2: "Desenhe sua assinatura, digite seu nome ou envie uma imagem e posicione-a na página desejada.",
      faq: {
        question: "Posso redimensionar e mover a assinatura antes de baixar?",
        answer: "Sim. Você ajusta posição, proporção e página exatamente onde deseja assinar o documento.",
      },
    },
    hi: {
      step2: "माउस/टच से हस्ताक्षर बनाएं, नाम टाइप करें या स्कैन की गई इमेज अपलोड कर पेज पर सही जगह रखें।",
      faq: {
        question: "क्या मैं हस्ताक्षर का आकार बदलकर किसी भी पेज पर लगा सकता हूँ?",
        answer: "हाँ, आप हस्ताक्षर को ड्रैग करके अपनी सुविधानुसार किसी भी पेज और आकार में सेट कर सकते हैं।",
      },
    },
    vi: {
      step2: "Vẽ chữ ký trực tiếp, gõ tên hoặc tải lên ảnh chữ ký rồi đặt vào vị trí mong muốn trên trang.",
      faq: {
        question: "Tôi có thể điều chỉnh kích thước và vị trí chữ ký ở nhiều trang không?",
        answer: "Có. Bạn dễ dàng phóng to, thu nhỏ và kéo chữ ký đến đúng vị trí trên mọi trang của tài liệu.",
      },
    },
  },
};

export function getLocalizedToolCopy(
  toolId: string,
  locale: string,
  localizedName: string
): LocalizedToolCopy | undefined {
  const frame = LOCALE_FRAMES[locale];
  const toolEntry = ACTION_AND_FAQ_BY_TOOL[toolId]?.[locale];
  if (!frame || !toolEntry) return undefined;

  return {
    howTo: [
      frame.uploadStep(localizedName),
      toolEntry.step2,
      frame.downloadStep(localizedName),
    ],
    faq: [toolEntry.faq, frame.privacyFaq],
  };
}
