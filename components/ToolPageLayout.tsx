"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, HelpCircle, Shield, Zap, Sparkles, CheckCircle2, Globe } from "lucide-react";
import { Tool, getToolsByCategory } from "@/lib/tools";
import FileUploader from "./FileUploader";
import Workspace from "./Workspace";
import ResultScreen from "./ResultScreen";

export interface ToolPageLayoutProps {
  tool: Tool;
  locale?: string;
}

interface UITextEntry {
  homeLabel: string;
  howTo: (name: string) => string;
  faq: string;
  related: string;
  availableLanguages: string;
  trustBadge: string;
  steps: [string, string, string];
  benefits: {
    instantTitle: string;
    instantDesc: string;
    privacyTitle: string;
    privacyDesc: string;
    freeTitle: string;
    freeDesc: string;
  };
}

const UI_TEXT: Record<string, UITextEntry> = {
  es: {
    homeLabel: "Inicio",
    howTo: (name) => `Cómo usar ${name} en 3 pasos sencillos`,
    faq: "Preguntas Frecuentes",
    related: "Explorar más herramientas PDF",
    availableLanguages: "Disponible en otros idiomas",
    trustBadge: "100% en el dispositivo • Seguro y privado",
    steps: ["1. Subir", "2. Configurar", "3. Descargar"],
    benefits: {
      instantTitle: "Ejecución Instantánea en el Navegador",
      instantDesc: "Se ejecuta directamente en su navegador con WebAssembly para un procesamiento inmediato sin latencia.",
      privacyTitle: "100% de Privacidad Garantizada",
      privacyDesc: "Sus archivos nunca salen de su dispositivo. Protegido con cifrado y sin almacenamiento en servidores remotos.",
      freeTitle: "100% Gratis para Siempre",
      freeDesc: "Sin marcas de agua ocultas, sin registro obligatorio y sin límites en sus tareas cotidianas con PDF.",
    },
  },
  fr: {
    homeLabel: "Accueil",
    howTo: (name) => `Comment utiliser ${name} en 3 étapes simples`,
    faq: "Foire Aux Questions",
    related: "Explorer d'autres outils PDF",
    availableLanguages: "Disponible dans d'autres langues",
    trustBadge: "100% sur l'appareil • Sécurisé et privé",
    steps: ["1. Téléverser", "2. Configurer", "3. Télécharger"],
    benefits: {
      instantTitle: "Exécution Instantanée dans le Navigateur",
      instantDesc: "S'exécute directement dans votre navigateur avec WebAssembly pour un traitement instantané sans latence.",
      privacyTitle: "100% Confidentialité Garantie",
      privacyDesc: "Vos fichiers ne quittent jamais votre appareil. Protection chiffrée sans stockage sur des serveurs distants.",
      freeTitle: "100% Gratuit pour Toujours",
      freeDesc: "Aucun filigrane masqué, aucune inscription requise et aucune limite sur vos tâches PDF quotidiennes.",
    },
  },
  id: {
    homeLabel: "Beranda",
    howTo: (name) => `Cara menggunakan ${name} dalam 3 langkah mudah`,
    faq: "Pertanyaan yang Sering Diajukan",
    related: "Jelajahi Alat PDF Lainnya",
    availableLanguages: "Tersedia dalam bahasa lain",
    trustBadge: "100% di perangkat • Aman & Privat",
    steps: ["1. Unggah", "2. Konfigurasi", "3. Unduh"],
    benefits: {
      instantTitle: "Eksekusi Instan di Browser",
      instantDesc: "Berjalan langsung di browser Anda menggunakan WebAssembly tanpa latensi dan tanpa antrean server.",
      privacyTitle: "100% Privasi Terjamin",
      privacyDesc: "File Anda tidak pernah meninggalkan perangkat Anda. Diproses lokal dengan keamanan penuh tanpa unggahan.",
      freeTitle: "Gratis Selamanya",
      freeDesc: "Tanpa watermark tersembunyi, tanpa wajib daftar, dan tanpa batasan untuk alur kerja PDF harian.",
    },
  },
  "pt-br": {
    homeLabel: "Início",
    howTo: (name) => `Como usar ${name} em 3 passos simples`,
    faq: "Perguntas Frequentes",
    related: "Explorar mais ferramentas PDF",
    availableLanguages: "Disponível em outros idiomas",
    trustBadge: "100% no dispositivo • Seguro e privado",
    steps: ["1. Enviar", "2. Configurar", "3. Baixar"],
    benefits: {
      instantTitle: "Execução Instantânea no Navegador",
      instantDesc: "Executado diretamente no seu navegador com WebAssembly para processamento imediato com zero latência.",
      privacyTitle: "100% de Privacidade Garantida",
      privacyDesc: "Seus arquivos nunca saem do seu dispositivo. Protegido com criptografia e sem servidores remotos.",
      freeTitle: "100% Gratuito para Sempre",
      freeDesc: "Sem marcas d'água ocultas, sem cadastro obrigatório e sem restrições nas suas tarefas com PDF.",
    },
  },
  hi: {
    homeLabel: "होम",
    howTo: (name) => `3 आसान चरणों में ${name} का उपयोग कैसे करें`,
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    related: "अन्य PDF टूल्स देखें",
    availableLanguages: "अन्य भाषाओं में उपलब्ध",
    trustBadge: "100% डिवाइस पर • सुरक्षित और निजी",
    steps: ["1. अपलोड करें", "2. कॉन्फ़िगर करें", "3. डाउनलोड करें"],
    benefits: {
      instantTitle: "ब्राउज़र में तुरंत प्रोसेसिंग",
      instantDesc: "बिना किसी देरी के तुरंत कार्य करने के लिए WebAssembly के साथ सीधे आपके ब्राउज़र में चलता है।",
      privacyTitle: "100% गोपनीयता की गारंटी",
      privacyDesc: "आपकी फाइलें कभी भी आपके डिवाइस से बाहर नहीं जातीं और किसी बाहरी सर्वर पर सेव नहीं होतीं।",
      freeTitle: "हमेशा के लिए मुफ़्त",
      freeDesc: "बिना किसी छिपे वॉटरमार्क, बिना साइन-अप और दैनिक PDF कार्यों पर बिना किसी सीमा के उपयोग करें।",
    },
  },
  vi: {
    homeLabel: "Trang chủ",
    howTo: (name) => `Cách sử dụng ${name} trong 3 bước đơn giản`,
    faq: "Câu hỏi thường gặp",
    related: "Khám phá thêm công cụ PDF",
    availableLanguages: "Có sẵn bằng các ngôn ngữ khác",
    trustBadge: "100% trên thiết bị • An toàn & Bảo mật",
    steps: ["1. Tải lên", "2. Thiết lập", "3. Tải xuống"],
    benefits: {
      instantTitle: "Xử lý Tức thì trên Trình duyệt",
      instantDesc: "Chạy trực tiếp trong trình duyệt với công nghệ WebAssembly cho tốc độ tức thì không độ trễ.",
      privacyTitle: "Bảo mật & Riêng tư 100%",
      privacyDesc: "Tệp của bạn không bao giờ rời khỏi thiết bị, không lưu trữ hay lập chỉ mục trên máy chủ từ xa.",
      freeTitle: "Miễn phí Mãi mãi",
      freeDesc: "Không đóng dấu chìm ẩn, không bắt buộc đăng ký và không giới hạn cho các tác vụ PDF hằng ngày.",
    },
  },
  ru: {
    homeLabel: "Главная",
    howTo: (name) => `Как использовать ${name} за 3 простых шага`,
    faq: "Часто задаваемые вопросы",
    related: "Другие инструменты PDF",
    availableLanguages: "Доступно на других языках",
    trustBadge: "100% на устройстве • Безопасно и конфиденциально",
    steps: ["1. Загрузить", "2. Настроить", "3. Скачать"],
    benefits: {
      instantTitle: "Мгновенная обработка в браузере",
      instantDesc: "Работает прямо в вашем браузере на базе WebAssembly без задержек и ожидания очередей на сервере.",
      privacyTitle: "100% гарантия конфиденциальности",
      privacyDesc: "Ваши файлы не покидают устройство и не загружаются на внешние серверы.",
      freeTitle: "Бесплатно навсегда",
      freeDesc: "Никаких скрытых водяных знаков, обязательной регистрации и ограничений на повседневную работу с PDF.",
    },
  },
  ar: {
    homeLabel: "الرئيسية",
    howTo: (name) => `كيفية استخدام ${name} في 3 خطوات بسيطة`,
    faq: "الأسئلة الشائعة",
    related: "استكشف المزيد من أدوات PDF",
    availableLanguages: "متوفر بلغات أخرى",
    trustBadge: "100% على جهازك • آمن وخاص بالكامل",
    steps: ["1. رفع الملف", "2. ضبط الإعدادات", "3. تحميل"],
    benefits: {
      instantTitle: "معالجة فورية داخل المتصفح",
      instantDesc: "يعمل مباشرة داخل متصفحك عبر WebAssembly لمعالجة فورية دون أي تأخير.",
      privacyTitle: "خصوصية مضمونة 100%",
      privacyDesc: "ملفاتك لا تغادر جهازك أبداً ولا يتم تخزينها أو قراءتها على خوادم خارجية.",
      freeTitle: "مجاني بالكامل للأبد",
      freeDesc: "بدون علامات مائية مخفية، وبدون تسجيل إجباري، وبدون قيود على مهام PDF اليومية.",
    },
  },
  ja: {
    homeLabel: "ホーム",
    howTo: (name) => `3つの簡単なステップで${name}を使用する方法`,
    faq: "よくある質問",
    related: "その他のPDFツール",
    availableLanguages: "他の言語で利用可能",
    trustBadge: "100%デバイス上で処理 • 安全でプライベート",
    steps: ["1. アップロード", "2. 設定", "3. ダウンロード"],
    benefits: {
      instantTitle: "ブラウザ上で即座に実行",
      instantDesc: "WebAssemblyによりブラウザ内で直接動作し、待ち時間ゼロで高速に処理します。",
      privacyTitle: "100%プライバシー保護",
      privacyDesc: "ファイルが外部サーバーへ送信・保存されることは一切なく、デバイス内で完結します。",
      freeTitle: "ずっと無料で利用可能",
      freeDesc: "透かしなし・登録不要で、毎日のPDF作業を制限なく快適に行えます。",
    },
  },
  tr: {
    homeLabel: "Ana Sayfa",
    howTo: (name) => `3 Kolay Adımda ${name} Nasıl Kullanılır`,
    faq: "Sıkça Sorulan Sorular",
    related: "Daha Fazla PDF Aracını Keşfedin",
    availableLanguages: "Diğer dillerde mevcuttur",
    trustBadge: "%100 Cihazınızda • Güvenli ve Gizli",
    steps: ["1. Yükle", "2. Yapılandır", "3. İndir"],
    benefits: {
      instantTitle: "Tarayıcıda Anında İşlem",
      instantDesc: "WebAssembly teknolojisiyle doğrudan tarayıcınızda gecikmesiz ve anında çalışır.",
      privacyTitle: "%100 Gizlilik Garantisi",
      privacyDesc: "Dosyalarınız cihazınızdan asla çıkmaz, harici sunucularda depolanmaz veya incelenmez.",
      freeTitle: "Sonsuza Dek Ücretsiz",
      freeDesc: "Gizli filigran yok, zorunlu kayıt yok ve günlük PDF işlerinizde kısıtlama yok.",
    },
  },
  de: {
    homeLabel: "Startseite",
    howTo: (name) => `So verwenden Sie ${name} in 3 einfachen Schritten`,
    faq: "Häufig gestellte Fragen",
    related: "Weitere PDF-Tools entdecken",
    availableLanguages: "In anderen Sprachen verfügbar",
    trustBadge: "100% auf dem Gerät • Sicher und privat",
    steps: ["1. Hochladen", "2. Konfigurieren", "3. Herunterladen"],
    benefits: {
      instantTitle: "Sofortige Verarbeitung im Browser",
      instantDesc: "Läuft dank WebAssembly direkt in Ihrem Browser – ohne Wartezeit und ohne Server-Upload.",
      privacyTitle: "100% Datenschutz garantiert",
      privacyDesc: "Ihre Dateien verlassen niemals Ihr Gerät und werden nicht auf fremden Servern gespeichert.",
      freeTitle: "Dauerhaft kostenlos",
      freeDesc: "Keine versteckten Wasserzeichen, keine Registrierungspflicht und keine Limits im Alltag.",
    },
  },
};

export default function ToolPageLayout({ tool, locale }: ToolPageLayoutProps) {
  const isRtl = locale === "ar";
  const locKey = locale?.toLowerCase();
  const locInfo = tool.localized
    ? Object.entries(tool.localized).find(([k]) => k.toLowerCase() === locKey)?.[1]
    : undefined;

  const displayName = locInfo?.name || tool.name;
  const displayDescription = locInfo?.description || tool.longDescription;
  const howToSteps = locInfo?.howTo || tool.howTo;
  const faqList = locInfo?.faq || tool.seo.faq;

  const ui: UITextEntry = (locKey && UI_TEXT[locKey]) || {
    homeLabel: "Home",
    howTo: (name: string) => `How to ${name} in 3 Simple Steps`,
    faq: "Frequently Asked Questions",
    related: "Explore More PDF Tools",
    availableLanguages: "Available in other languages",
    trustBadge: "100% On-Device • HIPAA, CCPA & FERPA Safe",
    steps: ["1. Upload", "2. Configure", "3. Download"],
    benefits: {
      instantTitle: "Instant Browser Execution",
      instantDesc: "Runs directly inside your browser with WebAssembly for zero latency and instant processing.",
      privacyTitle: "100% Privacy Guaranteed",
      privacyDesc: "Your files are not stored, read, or indexed. Protected with TLS 1.3 encryption.",
      freeTitle: "Free Forever",
      freeDesc: "No hidden watermarks, no mandatory signups, and no limits on essential everyday PDF workflows.",
    },
  };

  const [stage, setStage] = useState<"upload" | "workspace" | "result">("upload");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [resultData, setResultData] = useState<{
    fileName: string;
    bytes?: Uint8Array;
    multipleFiles?: { fileName: string; bytes: Uint8Array }[];
    originalSize?: number;
    newSize?: number;
    savingsPercentage?: number;
    targetKb?: number;
    targetMet?: boolean;
  } | null>(null);

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(files);
    setStage("workspace");
  };

  const handleComplete = (data: {
    fileName: string;
    bytes?: Uint8Array;
    multipleFiles?: { fileName: string; bytes: Uint8Array }[];
    originalSize?: number;
    newSize?: number;
    savingsPercentage?: number;
    targetKb?: number;
    targetMet?: boolean;
  }) => {
    setResultData(data);
    setStage("result");
  };

  const handleReset = () => {
    setSelectedFiles([]);
    setResultData(null);
    setStage("upload");
  };

  const relatedTools = getToolsByCategory(tool.category).filter((t) => t.id !== tool.id).slice(0, 4);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`min-h-screen flex flex-col bg-slate-50/60 ${isRtl ? "rtl text-right" : ""}`}
    >
      {/* Tool Hero Header */}
      <section className="pt-10 pb-6 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
        {/* Breadcrumb & Step Progress Stepper */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-slate-600">{ui.homeLabel}</Link>
            <ChevronRight className="w-3 h-3 rtl:rotate-180" />
            <span className="capitalize">{tool.category.replace("-", " ")}</span>
            <ChevronRight className="w-3 h-3 rtl:rotate-180" />
            <span className="text-slate-800 font-bold">{displayName}</span>
          </nav>

          {/* 3-Step Progress Indicator */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm text-[11px] font-bold">
            <span
              className={`px-3 py-1 rounded-xl transition-all ${
                stage === "upload"
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-slate-400"
              }`}
            >
              {ui.steps[0]}
            </span>
            <ChevronRight className="w-3 h-3 text-slate-300 rtl:rotate-180" />
            <span
              className={`px-3 py-1 rounded-xl transition-all ${
                stage === "workspace"
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-slate-400"
              }`}
            >
              {ui.steps[1]}
            </span>
            <ChevronRight className="w-3 h-3 text-slate-300 rtl:rotate-180" />
            <span
              className={`px-3 py-1 rounded-xl transition-all ${
                stage === "result"
                  ? "bg-green-600 text-white shadow-sm"
                  : "text-slate-400"
              }`}
            >
              {ui.steps[2]}
            </span>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
          {displayName}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {displayDescription}
        </p>
        <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>{ui.trustBadge}</span>
          </span>
        </div>
      </section>

      {/* Main Interactive Stage Container */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8">
        {stage === "upload" && (
          <FileUploader
            tool={tool}
            onFilesSelected={handleFilesSelected}
            multiple={tool.maxFiles > 1}
          />
        )}

        {stage === "workspace" && (
          <Workspace
            tool={tool}
            initialFiles={selectedFiles}
            onComplete={handleComplete}
            onCancel={handleReset}
          />
        )}

        {stage === "result" && resultData && (
          <ResultScreen
            tool={tool}
            fileName={resultData.fileName}
            fileBytes={resultData.bytes}
            multipleFiles={resultData.multipleFiles}
            originalSize={resultData.originalSize}
            newSize={resultData.newSize}
            savingsPercentage={resultData.savingsPercentage}
            targetKb={resultData.targetKb}
            targetMet={resultData.targetMet}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Trust & Features Strip */}
      <section className="py-14 border-y border-slate-200/80 bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 shadow-sm">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-sm mb-1">
                  {ui.benefits?.instantTitle || "Instant Browser Execution"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {ui.benefits?.instantDesc || "Runs directly inside your browser with WebAssembly for zero latency and instant processing."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 shadow-sm">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-sm mb-1">
                  {ui.benefits?.privacyTitle || "100% Privacy Guaranteed"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {ui.benefits?.privacyDesc || "Your files are not stored, read, or indexed. Protected with TLS 1.3 encryption."}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-sm mb-1">
                  {ui.benefits?.freeTitle || "Free Forever"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {ui.benefits?.freeDesc || "No hidden watermarks, no mandatory signups, and no limits on essential everyday PDF workflows."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How To Step-by-Step Guide */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center tracking-tight mb-10">
          {ui.howTo(displayName)}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {howToSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-slate-200/80 p-7 shadow-sm relative flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <span className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-500 text-white font-black text-sm flex items-center justify-center mb-5 shadow-md shadow-brand-500/20">
                  {idx + 1}
                </span>
                <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                  {step}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) Accordion */}
      {faqList.length > 0 && (
        <section className="py-16 bg-white border-t border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <HelpCircle className="w-8 h-8 text-brand-600 mx-auto mb-2" />
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {ui.faq}
              </h2>
            </div>

            <div className="space-y-4">
              {faqList.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-200/80 p-6 bg-slate-50/50"
                >
                  <h3 className="font-extrabold text-slate-800 text-base mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Available in Other Languages */}
      {tool.localized && Object.keys(tool.localized).length > 0 && (
        <section className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-slate-200/80">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4 text-brand-600" />
            <h2 className="text-base font-bold text-slate-900">
              {ui.availableLanguages}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {locale && (
              <Link
                href={`/${tool.slug}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-brand-500 hover:text-brand-600 hover:shadow-xs transition-all"
              >
                <span>English</span>
                <span className="text-[10px] text-slate-400">({tool.name})</span>
              </Link>
            )}
            {Object.entries(tool.localized).map(([langKey, langInfo]) => {
              if (locale && langKey.toLowerCase() === locale.toLowerCase()) return null;
              const langLabels: Record<string, string> = {
                es: "Español",
                fr: "Français",
                id: "Bahasa Indonesia",
                "pt-br": "Português",
                hi: "हिन्दी",
                vi: "Tiếng Việt",
                ru: "Русский",
                ar: "العربية",
                ja: "日本語",
                tr: "Türkçe",
                de: "Deutsch",
              };
              const label = langLabels[langKey.toLowerCase()] || langKey.toUpperCase();
              return (
                <Link
                  key={langKey}
                  href={`/${langKey.toLowerCase()}/${langInfo.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-brand-500 hover:text-brand-600 hover:shadow-xs transition-all"
                >
                  <span>{label}</span>
                  <span className="text-[10px] text-slate-400">({langInfo.name})</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-slate-200/80">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            {ui.related}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {relatedTools.map((rel) => {
              const relLoc =
                locKey && rel.localized
                  ? Object.entries(rel.localized).find(([k]) => k.toLowerCase() === locKey)?.[1]
                  : undefined;
              const relHref = relLoc?.reviewed ? `/${locKey}/${relLoc.slug}` : `/${rel.slug}`;
              const relName = relLoc?.name || rel.name;
              const relDesc = relLoc?.description || rel.shortDescription;
              return (
                <Link
                  key={rel.id}
                  href={relHref}
                  className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-brand-300 hover:shadow-lg transition-all group"
                >
                  <h3 className="font-extrabold text-slate-800 text-sm group-hover:text-brand-600 transition-colors mb-1.5">
                    {relName}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium line-clamp-2 leading-relaxed">
                    {relDesc}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
