export interface LinuxCommandExample {
  label: string;
  command: string;
  note: string;
}

export interface LinuxQA {
  q: string;
  a: string;
}

export interface LinuxDeepChapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  readTime: string;
  sections: {
    heading: string;
    points: string[];
  }[];
  commands: LinuxCommandExample[];
  qas: LinuxQA[];
  interactiveWidget?: 'boot' | 'fhs' | 'chmod' | 'distros';
}

export interface LinuxVideoChapter {
  time: string;
  label: string;
}

export interface LinuxVideoResource {
  id: string;
  kbEntryId: string;
  title: string;
  author: string;
  url: string;
  refTimestampLabel?: string;
  summary: string;
  hasPublishedChapters: boolean;
  chapters: LinuxVideoChapter[];
  keyTakeaways: { heading: string; text: string }[];
  commands: LinuxCommandExample[];
  qas: LinuxQA[];
}

export interface IcebergLayer {
  id: string;
  level: number;
  name: string;
  subtitle: string;
  tone: string;
  items: {
    name: string;
    role: string;
    category: string;
  }[];
}

export interface DistroProfile {
  name: string;
  base: string;
  packageManager: string;
  desktopDefault: string;
  releaseModel: string;
  bestFor: string;
  level: 'Başlangıç' | 'Orta' | 'İleri' | 'Oyun';
}

export interface FhsDirectory {
  path: string;
  role: string;
  examples: string;
}

export const LINUX_BOOT_STAGES: {
  step: string;
  name: string;
  detail: string;
  artifact: string;
}[] = [
  {
    step: '01',
    name: 'BIOS / UEFI & POST',
    detail:
      'Anakart donanımı test eder (Power-On Self-Test), Secure Boot doğrulamasını uygular ve ESP bölümündeki önyükleyiciyi bulur.',
    artifact: '/boot/efi/EFI/...',
  },
  {
    step: '02',
    name: 'Önyükleyici (GRUB / systemd-boot)',
    detail:
      'Kullanıcıya işletim sistemi veya çekirdek sürümü seçtirir (Dual Boot ekranı). Seçilen çekirdeği ve başlangıç RAM diskini belleğe yükler.',
    artifact: 'grub.cfg / vmlinuz',
  },
  {
    step: '03',
    name: 'Linux Çekirdeği (Kernel)',
    detail:
      'CPU zamanlaması, bellek haritası, kesmeler ve çekirdek sürücülerini başlatır; donanımı kullanıcı alanına soyutlar (Ring 0).',
    artifact: 'uname -r',
  },
  {
    step: '04',
    name: 'initramfs',
    detail:
      'Gerçek kök dosya sistemi (/) bağlanmadan önce disk şifreleme (LUKS), LVM, RAID veya dosya sistemi sürücülerini sağlayan geçici kök sistemidir.',
    artifact: 'initramfs-*.img',
  },
  {
    step: '05',
    name: 'systemd (PID 1)',
    detail:
      'Çekirdek tarafından başlatılan ilk kullanıcı alanı sürecidir. Dosya sistemlerini bağlar, ağ/ses/güvenlik duvarı servislerini paralel ayağa kaldırır.',
    artifact: 'systemctl status',
  },
  {
    step: '06',
    name: 'Giriş Yöneticisi & Masaüstü',
    detail:
      'GDM/SDDM/LightDM oturum ekranını açar; kullanıcı giriş yapınca X11 veya Wayland sunucusu, masaüstü ortamı (DE) ve kabuk (Shell) başlar.',
    artifact: 'graphical.target',
  },
];

export const LINUX_FHS_DIRS: FhsDirectory[] = [
  { path: '/', role: 'Kök dizin: Tüm dosya sistemi ağacının tek başlangıç noktasıdır (C:/D: yerine).', examples: 'Tüm diskler ve USB bellekler buraya bağlanır' },
  { path: '/boot', role: 'Önyükleme dosyaları: Çekirdek imajı, initramfs ve GRUB dosyaları.', examples: 'vmlinuz, initramfs, efi/' },
  { path: '/etc', role: 'Sistem genelindeki yapılandırma dosyaları (salt metin).', examples: 'fstab, hosts, ssh/sshd_config, os-release' },
  { path: '/home', role: 'Normal kullanıcıların kişisel verileri ve gizli ayar dosyaları (.config).', examples: '/home/kullanici/Belgeler' },
  { path: '/root', role: 'Yönetici (root) hesabının özel ev dizini.', examples: 'Sadece root erişebilir' },
  { path: '/usr', role: 'Kullanıcı programları, kütüphaneler, belgeler ve salt okunur paylaşılan veriler.', examples: '/usr/bin, /usr/lib, /usr/share' },
  { path: '/bin · /sbin', role: 'Temel çalıştırılabilir komutlar ve sistem yönetimi araçları (modern sistemlerde /usr altında bağlı).', examples: 'ls, cp, bash, mount, iptables' },
  { path: '/var', role: 'Sürekli değişen veriler: Günlükler, önbellekler, veritabanları ve web dosyaları.', examples: '/var/log, /var/cache, /var/lib' },
  { path: '/opt', role: 'Dağıtım deposu dışından eklenen bağımsız üçüncü taraf yazılımlar.', examples: 'Özel SDK veya tarayıcı paketleri' },
  { path: '/tmp', role: 'Geçici dosyalar; yeniden başlatmada genellikle temizlenir.', examples: 'Kurulum/oturum önbellekleri' },
  { path: '/dev', role: 'Donanım aygıtlarını temsil eden özel aygıt dosyaları.', examples: '/dev/nvme0n1, /dev/sda, /dev/null' },
  { path: '/proc · /sys', role: 'Diskte yer kaplamayan, çalışan çekirdek ve süreç bilgilerini sunan sanal dosya sistemleri.', examples: '/proc/cpuinfo, /proc/meminfo' },
];

export const LINUX_DISTRO_MATRIX: DistroProfile[] = [
  {
    name: 'Linux Mint',
    base: 'Ubuntu / Debian',
    packageManager: 'APT (.deb) + Flatpak',
    desktopDefault: 'Cinnamon / XFCE / MATE',
    releaseModel: 'Sabit (LTS)',
    bestFor: 'Windows’tan ilk kez geçenler; sade, kararlı ve düşük öğrenme eşiği.',
    level: 'Başlangıç',
  },
  {
    name: 'Ubuntu',
    base: 'Debian',
    packageManager: 'APT (.deb) + Snap',
    desktopDefault: 'GNOME',
    releaseModel: 'Sabit (6 ay / 2 yıl LTS)',
    bestFor: 'Geniş topluluk desteği, eğitim, sunucu ve geliştirme ortamları.',
    level: 'Başlangıç',
  },
  {
    name: 'Fedora',
    base: 'Bağımsız (RPM)',
    packageManager: 'DNF (.rpm) + Flatpak',
    desktopDefault: 'GNOME / KDE (Spin)',
    releaseModel: 'Yarı Güncel (6 ay)',
    bestFor: 'Güncel masaüstü, Wayland yenilikleri ve kurumsal Linux (RHEL) temeli.',
    level: 'Orta',
  },
  {
    name: 'Debian',
    base: 'Bağımsız',
    packageManager: 'APT (.deb)',
    desktopDefault: 'Seçilebilir (GNOME/XFCE/KDE)',
    releaseModel: 'Çok Kararlı (Stable)',
    bestFor: 'Üretim sunucuları, uzun ömürlü ve kaya gibi sağlam masaüstleri.',
    level: 'Orta',
  },
  {
    name: 'Bazzite',
    base: 'Fedora Atomic',
    packageManager: 'rpm-ostree + Flatpak',
    desktopDefault: 'KDE / GNOME (Oyun)',
    releaseModel: 'Değiştirilemez (Immutable)',
    bestFor: 'SteamOS benzeri kutudan hazır oyun bilgisayarı (Steam, Lutris, Heroic hazır).',
    level: 'Oyun',
  },
  {
    name: 'CachyOS',
    base: 'Arch Linux',
    packageManager: 'Pacman + AUR',
    desktopDefault: 'KDE / GNOME / Hyprland',
    releaseModel: 'Yuvarlanan (Rolling)',
    bestFor: 'Özel çekirdek ve x86-64-v3/v4 işlemci optimizasyonu ile yüksek oyun performansı.',
    level: 'Oyun',
  },
  {
    name: 'Arch Linux',
    base: 'Bağımsız',
    packageManager: 'Pacman + AUR',
    desktopDefault: 'Kullanıcı kurar',
    releaseModel: 'Yuvarlanan (Rolling)',
    bestFor: 'Sistemi sıfırdan tanımak isteyen mühendisler ve yüksek özelleştirme tutkunları.',
    level: 'İleri',
  },
];

export const LINUX_DEEP_CHAPTERS: LinuxDeepChapter[] = [
  {
    id: 'linux-mimarisi-acilis',
    number: '01',
    title: 'Linux Mimarisi, GNU/Linux ve Açılış (Boot) Süreci',
    shortTitle: 'Mimari & Boot',
    subtitle: 'Çekirdek (kernel), Ring 0/3 ayrımı, GNU kullanıcı alanı ve UEFI’den masaüstüne 6 aşamalı açılış.',
    readTime: '6 dk okuma',
    interactiveWidget: 'boot',
    sections: [
      {
        heading: 'Linux Nedir ve GNU/Linux Ne Demektir?',
        points: [
          'Linux teknik olarak yalnızca çekirdektir (kernel): Linus Torvalds tarafından 1991’de başlatılmış olup işlemci zamanlaması, bellek yönetimi, aygıt sürücüleri, dosya sistemi ve ağ katmanını yönetir.',
          'GNU/Linux işletim sistemi: GNU projesinin geliştirdiği temel komut araçları (coreutils), kabuk (Bash), derleyici zinciri (GCC) ve C kütüphanesi (glibc) Linux çekirdeğiyle birleştiğinde tam çalışan bir işletim sistemi oluşur.',
          'POSIX uyumluluğu: Linux, UNIX tasarım ilkelerini ("her şey bir dosyadır", küçük ve birleştirilebilir araçlar) benimser; bu yüzden sunucu, bulut, gömülü sistemler ve Android çekirdeğinde standarttır.',
        ],
      },
      {
        heading: 'Monolitik Çekirdek ve Kullanıcı / Çekirdek Alanı (Ring 0 vs Ring 3)',
        points: [
          'Çekirdek alanı (Kernel Space – Ring 0): Donanıma ve tüm belleğe doğrudan erişim yetkisine sahiptir. Bir hata burada oluşursa tüm sistem etkilenebilir (kernel panic).',
          'Kullanıcı alanı (User Space – Ring 3): Tarayıcılar, editörler ve terminal uygulamaları burada yalıtılmış biçimde çalışır. Donanıma erişmek için sistem çağrısı (syscall: open, read, write, fork) kullanmak zorundadır.',
          'Yüklenebilir çekirdek modülleri (LKM): Monolitik mimaride çekirdek tek parça olsa da Wi-Fi, ekran kartı veya USB sürücüleri yeniden derlemeden modül (.ko) olarak anlık yüklenip çıkarılabilir.',
        ],
      },
    ],
    commands: [
      { label: 'Çekirdek ve sistem bilgisi', command: 'uname -a && cat /etc/os-release', note: 'Aktif kernel sürümünü, CPU mimarisini ve dağıtım bilgisini gösterir.' },
      { label: 'Yüklü çekirdek modülleri', command: 'lsmod | head -n 15', note: 'Bellekte yüklü sürücü modüllerini listeler.' },
      { label: 'Açılış süresi analizi', command: 'systemd-analyze blame | head -n 10', note: 'Açılışı en çok geciktiren servisleri sıralar.' },
    ],
    qas: [
      { q: 'Linux ile GNU/Linux arasındaki temel fark nedir?', a: 'Linux yalnızca donanım-yazılım köprüsü olan çekirdektir; GNU araçları, paket yöneticisi ve masaüstü ortamıyla birleştiğinde GNU/Linux dağıtımı oluşur.' },
      { q: 'initramfs aşaması neden gereklidir?', a: 'Kök dosya sistemi şifreli (LUKS) veya özel bir disk yapısındaysa (LVM/RAID), çekirdek onu bağlamadan önce gerekli sürücüleri geçici RAM diskinden yükler.' },
    ],
  },
  {
    id: 'cekirdek-surec-bellek',
    number: '02',
    title: 'Süreç Yönetimi, Bellek (RAM/Swap/ZRAM) ve İzolasyon',
    shortTitle: 'Süreç & Bellek',
    subtitle: 'PID/PPID ağacı, sinyaller, CPU önceliği, OOM Killer, cgroups ve konteyner/sandbox mantığı.',
    readTime: '6 dk okuma',
    sections: [
      {
        heading: 'Süreçler (Processes), PID ve Sinyaller',
        points: [
          'Her çalışan program bir süreçtir ve benzersiz PID (Process ID) numarası taşır. PID 1 her zaman başlatma sistemidir (systemd). Yeni süreçler çoğunlukla fork() ve exec() çağrılarıyla oluşturulur.',
          'Zombi (Zombie) süreç: İşi bitmiş ama üst süreci (PPID) çıkış kodunu henüz okumadığı için süreç tablosunda kayıtlı kalan girdidir. Arka plan servisleri (daemon) ise terminalden bağımsız çalışan uzun ömürlü süreçlerdir.',
          'Önemli sinyaller: SIGTERM (15) uygulamadan verilerini kaydedip nazikçe kapanmasını ister; SIGKILL (9) çekirdek tarafından zorla sonlandırır; SIGHUP (1) servislere ayar dosyasını yeniden okutmak için kullanılır.',
        ],
      },
      {
        heading: 'Bellek Yönetimi: Sayfa Önbelleği, Swap ve ZRAM',
        points: [
          'Linux boş duran RAM’i disk okumalarını hızlandırmak için sayfa önbelleği (page cache / buffers) olarak değerlendirir ve uygulama isterse anında boşaltır ("kullanılan RAM israf değildir").',
          'Swap ve ZRAM: Fiziksel RAM dolduğunda az kullanılan sayfalar diskteki Swap alanına aktarılır. ZRAM ise RAM içinde sıkıştırılmış blok cihaz oluşturarak diskten çok daha hızlı takas performansı sağlar.',
          'Namespaces ve cgroups: Docker/Podman konteynerleri ile Flatpak sandbox yalıtımının arkasındaki iki çekirdek özelliğidir; namespaces görünürlüğü (PID, ağ, dosya), cgroups ise CPU/RAM kotalarını sınırlar.',
        ],
      },
    ],
    commands: [
      { label: 'Süreç ağacını ve detaylarını gör', command: 'ps aux | grep -i python\npstree -p | head -n 20', note: 'Belirli bir süreci ve üst-alt PID ilişkilerini inceler.' },
      { label: 'Bellek ve ZRAM/Swap durumu', command: 'free -h && swapon --show', note: 'İnsan okunabilir RAM, cache ve swap kullanımını gösterir.' },
      { label: 'Canlı süreç izleme & nazik kapatma', command: 'btop\nkill -15 <PID>', note: 'Kaynak kullanımını izler ve süreci önce SIGTERM ile durdurur.' },
    ],
    qas: [
      { q: 'kill -9 (SIGKILL) yerine neden önce kill -15 (SIGTERM) denenmelidir?', a: 'SIGTERM sürece açık dosyaları kapatma ve veriyi diske yazma şansı tanır; SIGKILL süreci anında sonlandırarak veri bozulmasına yol açabilir.' },
      { q: 'Flatpak ve Docker hangi Linux çekirdek özelliklerinden güç alır?', a: 'Süreç/ağ/dosya yalıtımı için Namespaces ve CPU/bellek sınırlandırması için cgroups mekanizmalarından yararlanır.' },
    ],
  },
  {
    id: 'fhs-inode-izinler',
    number: '03',
    title: 'Dosya Sistemi Hiyerarşisi (FHS), Inode ve İzin Modeli',
    shortTitle: 'FHS & İzinler',
    subtitle: 'Tek kök dizin (/), ext4/Btrfs/ZFS farkları, inode/bağlantılar ve rwx/chmod/chown güvenliği.',
    readTime: '7 dk okuma',
    interactiveWidget: 'fhs',
    sections: [
      {
        heading: 'Dosya Sistemleri (ext4, Btrfs, ZFS) ve Inode Mantığı',
        points: [
          'Inode: Bir dosyanın adını değil; boyutunu, sahibini, izinlerini, zaman damgalarını ve diskteki blok konumlarını tutan meta veri kaydıdır. Sembolik bağlantı (symlink) hedef dosya yolunu işaret ederken sabit bağlantı (hard link) aynı inode numarasını paylaşır.',
          'ext4: Hızlı, olgun ve kararlı varsayılan Linux dosya sistemidir. Günlükleme (journaling) sayesinde elektrik kesintilerinde tutarlılık sağlar.',
          'Btrfs ve ZFS: Copy-on-Write (CoW), yerleşik sıkıştırma, sağlama toplamı (checksum) ve anlık görüntü (snapshot) desteği sunar; Timeshift/Snapper ile sistem bozulduğunda saniyeler içinde geri dönmeyi sağlar.',
        ],
      },
      {
        heading: 'Kullanıcı, Grup ve İzin Bitleri (rwx / chmod / chown)',
        points: [
          'Her dosya 3 düzeyde izin taşır: Sahip (u), Grup (g) ve Diğerleri (o). Okuma r=4, Yazma w=2, Çalıştırma x=1 değerleriyle toplanır (ör. 7=rwx, 6=rw-, 5=r-x, 4=r--).',
          'Yaygın kalıplar: 644 (metin/ayar dosyaları: sahip yazar, herkes okur), 755 (program ve dizinler: sahip yazar, herkes okur/çalıştırır), 600 (SSH özel anahtarı gibi gizli dosyalar: sadece sahip).',
          'Özel bitler: SUID (dosyayı çalıştıran kişi geçici olarak dosya sahibinin yetkisini alır, ör. passwd), SGID (dizin içindeki yeni dosyalar üst grubu miras alır), Sticky Bit (/tmp gibi ortak dizinde herkesin sadece kendi dosyasını silebilmesini sağlar).',
        ],
      },
    ],
    commands: [
      { label: 'Disk ve dosya sistemi türleri', command: 'lsblk -f && df -h', note: 'Bölümleri, UUID değerlerini, ext4/btrfs türünü ve boş alanı listeler.' },
      { label: 'İzinleri ve inode numarasını incele', command: 'ls -li ~/.ssh\nchmod 600 ~/.ssh/id_ed25519', note: 'İzin bitlerini ve inode değerini gösterir; SSH anahtarını güvenli yapar.' },
      { label: 'Sembolik ve sabit bağlantı oluştur', command: 'ln -s hedef.txt kisayol.txt\nln hedef.txt ayni_inode.txt', note: 'Symlink ile hard link arasındaki farkı uygulamalı test eder.' },
    ],
    qas: [
      { q: 'Dizinlerde çalıştırma (x) izni ne anlama gelir?', a: 'Bir dizine cd ile girebilmek ve içindeki dosyalara erişebilmek için x izni gerekir; r izni tek başına sadece dosya adlarını listeler.' },
      { q: 'Symlink ile hard link arasındaki temel fark nedir?', a: 'Symlink dosya yoluna işaret eder (hedef silinirse kırılır); hard link aynı inode’u paylaşır (orijinal ad silinse bile veri kalır).' },
    ],
  },
  {
    id: 'chmod-interaktif-laboratuvar',
    number: '04',
    title: 'Etkileşimli İzin Laboratuvarı ve Güvenli Yetki Pratiği (sudo)',
    shortTitle: 'chmod & sudo',
    subtitle: 'r/w/x izinlerini canlı hesapla; root/sudo en az yetki ilkesini ve dosya sahipliğini pekiştir.',
    readTime: '4 dk okuma',
    interactiveWidget: 'chmod',
    sections: [
      {
        heading: 'root, sudo ve En Az Yetki İlkesi',
        points: [
          'Linux’ta tam yönetici hesabı root (UID 0)’dır. Günlük oturumda asla root kullanılmamalı; yönetimsel işlemler sudo ile geçici ve denetlenebilir (loglanan) biçimde çalıştırılmalıdır.',
          'İnternette görülen "sudo chmod -R 777" gibi öneriler ciddi güvenlik açığıdır; dosya bütünlüğünü yok eder ve tüm yerel kullanıcılara yazma/çalıştırma yetkisi verir.',
          'visudo: /etc/sudoers dosyası doğrudan editörle değil her zaman visudo ile düzenlenmelidir; sözdizimi hatasını kaydedilmeden yakalayıp sistemi kilitlenmekten korur.',
        ],
      },
    ],
    commands: [
      { label: 'Sahiplik değiştirme (chown)', command: 'sudo chown kullanici:grup proje_klasoru\nsudo chmod 750 proje_klasoru', note: 'Klasörün sahibini/grubunu günceller ve dış erişimi kapatır.' },
      { label: 'Aktif kullanıcı kimliği ve grupları', command: 'id && groups', note: 'UID, GID ve üye olunan (sudo, docker vb.) grupları listeler.' },
    ],
    qas: [
      { q: 'Neden chmod 777 kullanılmamalıdır?', a: 'Sistemdeki herhangi bir kullanıcının veya zararlı sürecin dosyayı değiştirmesine ve çalıştırmasına izin vererek yetki yükseltme riski oluşturur.' },
    ],
  },
  {
    id: 'terminal-shell-pipes',
    number: '05',
    title: 'Terminal, Kabuk (Shell), Yönlendirme ve Bash Scripting',
    shortTitle: 'Shell & Pipes',
    subtitle: 'GUI/CLI/TUI ayrımı, stdin/stdout/stderr, grep/awk/sed/fzf ve temel otomasyon betikleri.',
    readTime: '7 dk okuma',
    sections: [
      {
        heading: 'Terminal vs Kabuk (Shell) ve Arayüz Türleri',
        points: [
          'Terminal emülatörü (Konsole, GNOME Terminal, Alacritty) metin giriş-çıkış penceresini sağlar. Gerçek sanal konsollara (TTY) Ctrl+Alt+F3 gibi kısayollarla erişilir.',
          'Kabuk (Shell) yazılan komutu yorumlayıp çalıştıran programdır: Bash (evrensel standart), Zsh (güçlü eklenti/otomatik tamamlama), Fish (kutudan renkli ve kullanıcı dostu öneriler).',
          'Arayüzler: GUI (fareli görsel pencere), CLI (metin satırlı otomasyon ve uzak yönetim), TUI (terminal içinde kutulu/menülü arayüzler: btop, nano, mc, nmtui).',
        ],
      },
      {
        heading: 'Standart Akışlar, Boru Hatları (|) ve Bash Otomasyonu',
        points: [
          'Üç temel akış: stdin (0 - giriş), stdout (1 - normal çıktı), stderr (2 - hata çıktısı). > dosyanın üzerine yazar, >> sonuna ekler, 2>&1 hatayı normal çıktıya birleştirir.',
          'Boru hattı (|): Bir komutun stdout çıktısını diske yazmadan bir sonraki komutun stdin girdisine bağlar. Küçük tek amaçlı araçlar (grep, awk, sed, sort, uniq, wc, fzf) böylece dev iş akışlarına dönüşür.',
          'Bash betiği (script): İlk satıra #!/usr/bin/env bash yazılır, chmod +x betik.sh ile çalıştırılabilir yapılır. Her komut bitişinde 0 (başarılı) veya 0 dışı (hata) çıkış kodu ($?) üretir.',
        ],
      },
    ],
    commands: [
      { label: 'Boru hattı ile log analizi', command: 'grep -i "error" /var/log/syslog 2>/dev/null | tail -n 20', note: 'Hata satırlarını filtreler ve son 20 kaydı ekrana getirir.' },
      { label: 'Dosya arama ve etkileşimli seçim', command: 'find . -maxdepth 3 -name "*.ts" | fzf', note: 'TypeScript dosyalarını bulup bulanık arama ile anında seçer.' },
      { label: 'Basit Bash otomasyon kalıbı', command: '#!/usr/bin/env bash\nset -euo pipefail\necho "Yedek alınıyor: $(date +%F)"', note: 'Hata durumunda güvenli duruş sağlayan profesyonel script başlığı.' },
    ],
    qas: [
      { q: 'set -euo pipefail satırı Bash betiklerinde ne işe yarar?', a: 'Bir komut başarısız olduğunda (-e), tanımsız değişken kullanıldığında (-u) veya boru hattındaki ara bir komut çöktüğünde (-o pipefail) betiği güvenle durdurur.' },
    ],
  },
  {
    id: 'paket-derleme-lisans',
    number: '06',
    title: 'Paket Yönetimi, Kaynak Koddan Derleme ve Lisanslar',
    shortTitle: 'Paket & Lisans',
    subtitle: 'APT/DNF/Pacman, AUR, Flatpak/Flatseal, AppImage, CMake/make derleme ve GPL vs MIT.',
    readTime: '6 dk okuma',
    sections: [
      {
        heading: 'Geleneksel vs Evrensel Paket Sistemleri',
        points: [
          'Merkezi dağıtım yöneticileri: Debian/Ubuntu ailesi APT (.deb), Fedora/RHEL ailesi DNF (.rpm), Arch ailesi Pacman kullanır. Paketler kriptografik imzalı depolardan iner ve bağımlılıklar otomatik çözülür.',
          'Flatpak (Flathub) ve Snap: Uygulamayı kendi bağımlılıklarıyla yalıtılmış (sandboxed) kapsayıcıda çalıştırır. Flatseal ile Flatpak izinleri (ev dizini, ağ, kamera) tek tek kısıtlanabilir.',
          'AppImage: Kurulum gerektirmeden tek çalıştırılabilir dosyadan açılır (chmod +x uygulama.AppImage). AUR (Arch User Repository) ise topluluğun paylaştığı PKGBUILD derleme tarifleri deposudur.',
        ],
      },
      {
        heading: 'Derleme Mantığı ve Özgür Yazılım Lisansları',
        points: [
          'Kaynak koddan derleme: C/C++/Rust gibi dillerle yazılan kaynak kodun derleyiciyle (GCC/Clang) işlemcinin çalıştırabileceği ikili (binary) dosyaya çevrilmesidir. Standart akış genelde cmake/configure -> make -> make install şeklindedir.',
          'Özgür Yazılım (FOSS) vs Açık Kaynak vs Özel Mülkiyet: Özgür yazılım 4 temel kullanıcı özgürlüğünü (çalıştırma, inceleme/değiştirme, kopyalama, geliştirilmiş halini paylaşma) güvenceye alır.',
          'GPL (Copyleft) türev eserin de aynı özgür lisansla paylaşılmasını şart koşar; MIT/BSD/Apache gibi izin verici lisanslar kaynak atfıyla kapalı veya ticari kullanıma izin verir.',
        ],
      },
    ],
    commands: [
      { label: 'Sistem güncelleme komutları', command: 'sudo apt update && sudo apt upgrade    # Ubuntu/Mint\nsudo dnf upgrade                       # Fedora\nsudo pacman -Syu                       # Arch/CachyOS', note: 'Dağıtım ailesine göre tüm sistem ve uygulamaları tek adımda günceller.' },
      { label: 'Flatpak yönetim ve izin inceleme', command: 'flatpak update\nflatpak info --show-permissions org.mozilla.firefox', note: 'Evrensel uygulamaları günceller ve yalıtım izinlerini denetler.' },
    ],
    qas: [
      { q: 'Özgür yazılım ile ücretsiz yazılım aynı şey midir?', a: 'Hayır. Özgürlük fiyattan değil kullanıcının yazılımı inceleme, değiştirme ve paylaşma haklarından gelir.' },
    ],
  },
  {
    id: 'systemd-ag-guvenlik',
    number: '07',
    title: 'Servisler (systemd), Günlükler, Ağ ve Güvenlik Sertleştirme',
    shortTitle: 'systemd & Güvenlik',
    subtitle: 'systemctl, journalctl, ss/ip/dig ağ teşhisi, SSH anahtarları, UFW/nftables ve antivirüs gerçeği.',
    readTime: '6 dk okuma',
    sections: [
      {
        heading: 'systemd Servisleri ve Zamanlanmış Görevler',
        points: [
          'Modern dağıtımların çoğunda servisler .service unit dosyalarıyla systemd üzerinden yönetilir. start/stop anlık çalıştırır, enable/disable sistem açılışında otomatik başlamayı kontrol eder.',
          'journalctl: Metin günlüklerini zaman, servis (-u) ve öncelik düzeyine (-p 3 hata seviyesi) göre saniyeler içinde filtrelemeyi sağlar. Zamanlanmış görevlerde klasik cron yanında systemd timer tercih edilebilir.',
        ],
      },
      {
        heading: 'Ağ Teşhisi, Güvenlik Duvarı ve Antivirüs Gerçeği',
        points: [
          'Temel ağ görünümü: ifconfig/netstat yerine modern iproute2 araçları (ip a, ip r, ss -tulpn) standarttır; açık dinleyen portları ve bağlı süreçleri doğrudan gösterir.',
          'Savunma katmanları: İmzalı paket depoları ve root/kullanıcı ayrımı Linux’u doğal olarak daha dayanıklı kılar. Bunun üzerine UFW/Gufw (arkada nftables), parola yerine SSH Ed25519 anahtarlı erişim, Fail2Ban ve Fedora/RHEL’de SELinux veya Ubuntu’da AppArmor eklenir.',
          'Antivirüs notu: Windows’a dosya aktaran sunucu veya çift sistemli bilgisayarlarda isteğe bağlı ClamAV/ClamTk taraması faydalıdır; ancak en kritik kural anlamadığın komutları sudo ile çalıştırmamaktır.',
        ],
      },
    ],
    commands: [
      { label: 'Servis durumu ve son hatalar', command: 'systemctl status NetworkManager\njournalctl -p 3 -xb', note: 'Ağ servisini kontrol eder ve mevcut açılıştaki kritik hataları gösterir.' },
      { label: 'IP, rota ve açık portları denetle', command: 'ip a && ss -tulpn', note: 'Ağ arayüzlerini ve dinleyen TCP/UDP portlarını listeler.' },
      { label: 'UFW güvenlik duvarını aç', command: 'sudo ufw default deny incoming\nsudo ufw enable && sudo ufw status verbose', note: 'Gelen istenmeyen bağlantıları kapatıp güvenlik duvarını etkinleştirir.' },
    ],
    qas: [
      { q: 'systemctl enable ile systemctl start arasındaki fark nedir?', a: 'start servisi hemen şimdi çalıştırır; enable ise servisi her bilgisayar açılışında otomatik başlayacak şekilde ayarlar (ikisini birlikte yapmak için --now eklenir).' },
    ],
  },
  {
    id: 'de-dualboot-oyun',
    number: '08',
    title: 'Dağıtımlar, Masaüstü (X11/Wayland), Dual Boot ve Oyun Ekosistemi',
    shortTitle: 'Dağıtım & Oyun',
    subtitle: 'Doğru distro seçimi, Wayland avantajları, Dual Boot hazırlığı ve Proton/DXVK/Gamescope.',
    readTime: '7 dk okuma',
    interactiveWidget: 'distros',
    sections: [
      {
        heading: 'Masaüstü Ortamı (DE), Pencere Yöneticisi ve X11 vs Wayland',
        points: [
          'GNOME sade ve odak odaklı, KDE Plasma yüksek özelleştirilebilir, XFCE/Cinnamon ise hafif ve klasik Windows düzenine yakındır. i3, Bspwm ve Hyprland gibi döşemeli pencere yöneticileri (Tiling WM) klavye hızını maksimize eder.',
          'X11 vs Wayland: X11 eski uygulama uyumluluğuyla bilinir; Wayland ise pencereler arası güçlü güvenlik izolasyonu, yırtılmasız akıcı çizim, HiDPI ölçekleme ve farklı yenileme hızına sahip çoklu monitör desteği sunar.',
        ],
      },
      {
        heading: 'Dual Boot Hazırlığı ve Linux Oyun Yığını',
        points: [
          'Dual Boot altın kuralları: Mümkünse Windows ve Linux’u ayrı fiziksel disklere kur; öncesinde verilerini yedekle, BitLocker’ı kapat (veya anahtarı sakla), Windows Hızlı Başlangıç (Fast Startup) özelliğini kapat ve önce Live USB ile donanımı test et.',
          'Oyun katmanı: Wine Windows API çağrılarını Linux’a uyarlar; Proton (Steam Play) buna DXVK (D3D 8/9/10/11 → Vulkan) ve VKD3D-Proton (D3D 12 → Vulkan) ekler. Proton-GE (ProtonUp-Qt), Heroic (Epic/GOG) ve Lutris ekosistemi tamamlar.',
          'Anti-Cheat ve kurtarma: İndirmeden önce ProtonDB ve areweanticheatyet kontrol edilmeli. Çekirdek seviyesi anti-cheat isteyen bazı rekabetçi oyunlar (Valorant, LoL, Fortnite) için Dual Boot gerekir. Güncelleme öncesi Timeshift/Snapper snapshot almak hayat kurtarır.',
        ],
      },
    ],
    commands: [
      { label: 'GPU sürücü ve Vulkan doğrulama', command: 'lspci -k | grep -EA3 "VGA|3D|Display"\nvulkaninfo --summary', note: 'Aktif ekran kartı sürücüsünü ve Vulkan desteğini doğrular.' },
      { label: 'Steam başlatma seçenekleri', command: 'PROTON_LOG=1 %command%\ngamemoderun mangohud %command%\ngamescope -w 1920 -h 1080 -W 2560 -H 1440 -F fsr -f -- %command%', note: 'Sırasıyla hata günlüğü, FPS/sıcaklık katmanı ve FSR ölçekleme.' },
    ],
    qas: [
      { q: 'Distro Hopping neden öğrenmeyi yavaşlatır?', a: 'Temel Linux çekirdeği, kabuk, izinler ve servisler çoğu dağıtımda aynıdır. Sürekli dağıtım değiştirmek yerine kararlı bir ana dağıtıma birkaç ay odaklanmak çok daha verimlidir.' },
      { q: 'Dual Boot öncesi Fast Startup neden kapatılır?', a: 'Windows diskleri hazırda bekletme modunda kilitli bıraktığı için Linux bu diskleri salt okunur açabilir veya veri bozulması riski oluşur.' },
    ],
  },
];

export const YUSUF_IPEK_VIDEO_RESOURCES: LinuxVideoResource[] = [
  {
    id: 'vid-linux-terimleri',
    kbEntryId: 'kb_yusuf_ipek_linux_terimleri',
    title: 'Yeni Başlayanlar İçin Linux Terimleri',
    author: 'Yusuf İpek',
    url: 'https://youtu.be/Ra1_re70-7c?list=PLWP6TIDg1G1Q',
    summary:
      'Linux dünyasına ilk adım atarken karşılaşılan temel kavramları (çekirdek, GNU/Linux, dağıtım, masaüstü ortamı, terminal, kabuk, GUI/CLI/TUI, X11/Wayland, lisanslar ve derleme) sade ve sistemli biçimde açıklar.',
    hasPublishedChapters: true,
    chapters: [
      { time: '0:00', label: 'Giriş' },
      { time: '0:44', label: 'Linux nedir?' },
      { time: '1:06', label: 'GNU/Linux nedir?' },
      { time: '2:24', label: 'Dağıtım nedir?' },
      { time: '3:56', label: 'Masaüstü ortamı nedir?' },
      { time: '5:35', label: 'Terminal nedir?' },
      { time: '7:12', label: 'GUI / CLI / TUI nedir?' },
      { time: '8:10', label: 'Kabuk (Shell) nedir?' },
      { time: '8:46', label: 'X11 / Wayland nedir?' },
      { time: '10:08', label: 'Özgür / Açık kaynak / Özel mülkiyet yazılım' },
      { time: '12:01', label: 'Derlenmiş program / Kaynak koddan derleme' },
      { time: '14:03', label: 'Kapanış' },
    ],
    keyTakeaways: [
      { heading: 'Çekirdek vs Dağıtım', text: 'Linux yalnızca çekirdektir; GNU araçları, paket yöneticisi ve masaüstü ortamı birleşince dağıtım (Ubuntu, Mint, Fedora, Arch) oluşur.' },
      { heading: 'Terminal vs Shell', text: 'Terminal girdi/çıktı penceresi (emülatör), Shell (Bash/Zsh/Fish) ise komutu yorumlayıp çekirdeğe ileten programdır.' },
      { heading: 'X11 vs Wayland', text: 'Wayland daha güçlü pencere izolasyonu, yırtılmasız akıcı çizim, HiDPI ölçekleme ve karma yenileme hızlı çoklu monitör desteği sağlar.' },
      { heading: 'Lisans ve Derleme', text: 'Özgür yazılım kullanıcı özgürlüğüne odaklanır (GPL copyleft vs MIT permissive). Paket depoları hazır derlenmiş ikili paket sunar.' },
    ],
    commands: [
      { label: 'Çekirdek ve dağıtım', command: 'uname -r && cat /etc/os-release', note: 'Aktif kernel ve dağıtım kimliği.' },
      { label: 'Kullanılan kabuk', command: 'echo $SHELL', note: 'Varsayılan shell bilgisini gösterir.' },
    ],
    qas: [
      { q: 'Bir dağıtımdan diğerine geçmeden masaüstü ortamı değişir mi?', a: 'Evet; ancak çakışan ayarları önlemek için başlangıçta dağıtımın varsayılan sürümünü (spin/flavor) seçmek daha temizdir.' },
    ],
  },
  {
    id: 'vid-linux-uygulama-buzdagi',
    kbEntryId: 'kb_yusuf_ipek_linux_uygulama_buzdagi',
    title: 'Linux Uygulama Buzdağı',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=d7wmG6u45LQ&t=645s',
    refTimestampLabel: '10:45 (t=645s)',
    summary:
      'Linux ekosistemindeki yazılımları herkesin bildiği yüzey GUI uygulamalarından terminal/TUI güç araçlarına ve çekirdek/sistem mühendisliği araçlarına kadar katman katman inceler. (Açıklamada resmi statik bölüm zaman damgaları yer almamaktadır.)',
    hasPublishedChapters: false,
    chapters: [],
    keyTakeaways: [
      { heading: 'Yüzey ve Sığ Sular', text: 'Firefox/Brave, VLC/MPV, LibreOffice, GIMP/Inkscape, Obsidian, Joplin, KDE Connect, LocalSend, Syncthing, GParted, Flameshot.' },
      { heading: 'Orta Katman', text: 'Kdenlive, Audacity, Blender, Flatseal, Gufw, Remmina, VS Code, Neovim, Emacs ve döşemeli WM’ler (i3, Bspwm, Hyprland).' },
      { heading: 'Derin Sular (CLI/TUI)', text: 'awk, sed, grep, fzf, htop/btop, fastfetch, ranger/nnn/Yazi, curl/wget, nmap/tcpdump ve tmux/screen.' },
      { heading: 'En Dip Katman', text: 'make menuconfig, GCC/Clang, strace, gdb, perf, Btrfs/ZFS/LVM, nftables ve Magic SysRq kurtarma.' },
    ],
    commands: [
      { label: 'Sistem ve kaynak takibi', command: 'btop && fastfetch', note: 'Popüler TUI sistem izleme ve donanım özeti.' },
      { label: 'Flatpak izin denetimi', command: 'flatpak info --show-permissions org.mozilla.firefox', note: 'Flatseal’in arkasındaki komut satırı karşılığı.' },
    ],
    qas: [
      { q: 'Flatseal neden kritiktir?', a: 'Flatpak uygulamalarının dosya sistemi, kamera, mikrofon ve ağ izinlerini güvenli ve görsel biçimde daraltmaya yarar.' },
    ],
  },
  {
    id: 'vid-linuxa-gecis',
    kbEntryId: 'kb_yusuf_ipek_linuxa_gecis_rehberi',
    title: 'Linux’a Mı Geçiyorsun? Bilmen Gereken HER ŞEY',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=KQiyqDw95q0&t=157s',
    refTimestampLabel: '02:37 (t=157s)',
    summary:
      'Windows kullanıcılarının Linux’a geçmeden önce bilmesi gereken her konu: dağıtım seçimi, yazılım yükleme, Windows programları, oyun, dosya sistemi, sürücüler, antivirüs gerçeği, terminal, masaüstü ortamı, distro hopping ve hata çözümü.',
    hasPublishedChapters: true,
    chapters: [
      { time: '00:00:00', label: 'Giriş' },
      { time: '00:00:41', label: 'Dağıtımlar (paylaşılan an: 02:37)' },
      { time: '00:03:02', label: 'Yazılım Yükleme' },
      { time: '00:05:53', label: 'Windows Yazılımları' },
      { time: '00:07:01', label: 'Oyun' },
      { time: '00:09:08', label: 'Dosya Sistemi' },
      { time: '00:12:26', label: 'Sürücüler (Driverlar)' },
      { time: '00:14:01', label: 'Antivirüs' },
      { time: '00:14:55', label: 'Terminal' },
      { time: '00:16:41', label: 'Masaüstü Ortamı' },
      { time: '00:17:55', label: 'Distro Hopping' },
      { time: '00:18:52', label: 'Ya hatayla karşılaşırsam?' },
    ],
    keyTakeaways: [
      { heading: 'Dual Boot Altın Kuralları', text: 'Mümkünse ayrı fiziksel disk kullan; öncesinde yedek al, BitLocker ve Hızlı Başlangıç’ı (Fast Startup) kapat, Live USB ile test et.' },
      { heading: 'Windows Uygulamaları', text: 'Önce yerel açık kaynak alternatifleri ve web sürümlerini dene; zorunlu programlarda Wine, Bottles veya sanal makine kullan.' },
      { heading: 'Sürücü ve Güvenlik', text: 'AMD/Intel sürücüleri çekirdekte hazırdır; NVIDIA için sahipli sürücü seçilir. İmzalı depolar, sudo ayrımı ve UFW saldırı yüzeyini küçültür.' },
      { heading: 'Hata Çözme', text: 'Hata mesajını oku, dağıtım belgeleri ve Arch Wiki’ye bak, anlamadığın komutu sudo ile çalıştırma, Timeshift snapshot kullan.' },
    ],
    commands: [
      { label: 'Bölümler ve açılış hataları', command: 'lsblk -f\njournalctl -p 3 -xb', note: 'Disk yapısını ve son kritik açılış hatalarını denetler.' },
    ],
    qas: [
      { q: 'Antivirüs şart mıdır?', a: 'Günlük bilinçli kullanımda resmi depolar, yetki ayrımı ve UFW yeterlidir; Windows’a dosya paylaşılıyorsa ClamAV isteğe bağlı ek katman olur.' },
    ],
  },
  {
    id: 'vid-linuxta-oyun',
    kbEntryId: 'kb_yusuf_ipek_linuxta_oyun_rehberi',
    title: 'Linux’ta Oyun Oynamak İçin Bilmen Gereken HER ŞEY',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=n9fhjlIxvjU',
    summary:
      'Modern Linux oyunculuğu: Wine/Proton, DXVK ve VKD3D-Proton, Proton-GE/ProtonUp-Qt, Steam başlatma komutları (PROTON_LOG, MangoHud, GameMode, Gamescope FSR), Lutris/Heroic, ProtonDB/Anti-Cheat ve Bazzite/CachyOS/Mint dağıtımları. (Açıklamada statik bölüm zaman damgası bulunmamaktadır.)',
    hasPublishedChapters: false,
    chapters: [],
    keyTakeaways: [
      { heading: 'Grafik Çeviri Katmanı', text: 'DXVK (Direct3D 8/9/10/11 → Vulkan) ve VKD3D-Proton (Direct3D 12 → Vulkan) Wine/Proton içinde yüksek verimle çalışır.' },
      { heading: 'Steam Dışı Mağazalar', text: 'Epic Games ve GOG için Heroic Games Launcher; tüm kütüphaneler ve emülatörler için Lutris kurulum betikleri kullanılır.' },
      { heading: 'Kontrol ve Dağıtımlar', text: 'ProtonDB ve areweanticheatyet ile uyumluluğa bakılır. Hazır oyun deneyimi için Bazzite (Fedora Atomic), maksimum hız için CachyOS (Arch) öne çıkar.' },
      { heading: 'Secure Boot & Anti-Cheat', text: 'Kernel seviyesi anti-cheat isteyen bazı rekabetçi oyunlar Linux’u resmi olarak engeller; Secure Boot açıkken NVIDIA/MOK imzalama gerekebilir.' },
    ],
    commands: [
      { label: 'PROTON_LOG hata günlüğü', command: 'PROTON_LOG=1 %command%', note: 'Ev dizininde steam-[ID].log dosyası oluşturur.' },
      { label: 'MangoHud + GameMode', command: 'gamemoderun mangohud %command%', note: 'FPS/sıcaklık katmanı ve performans modu.' },
      { label: 'Gamescope FSR ölçekleme', command: 'gamescope -w 1920 -h 1080 -W 2560 -H 1440 -F fsr -f -- %command%', note: '1080p render alıp 1440p ekrana FSR uygular.' },
    ],
    qas: [
      { q: 'Proton-GE nasıl kolayca kurulur?', a: 'ProtonUp-Qt arayüz uygulaması indirilerek Steam, Lutris veya Heroic için tek tıkla eklenir.' },
    ],
  },
  {
    id: 'vid-neden-2025-linux',
    kbEntryId: 'kb_yusuf_ipek_neden_2025_linux',
    title: 'Neden 2025’te Linux Kullanıyorum?',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=G1lEUdYpzVw',
    summary:
      '2025 yılında günlük işletim sistemi olarak Linux kullanmanın temel nedenleri: kişiselleştirme, kullanıcı özgürlüğü, özgür yazılım ekosistemi, telemetrisiz mahremiyet, terminal hızı ve merkezi paket yöneticileri.',
    hasPublishedChapters: true,
    chapters: [
      { time: '00:00', label: 'Giriş' },
      { time: '00:49', label: 'Kişiselleştirme' },
      { time: '02:23', label: 'Özgürüm' },
      { time: '03:36', label: 'Özgür Yazılım Üzerine Kurulu' },
      { time: '05:04', label: 'Mahremiyet' },
      { time: '06:49', label: 'Terminal' },
      { time: '07:34', label: 'Paket Yöneticileri' },
    ],
    keyTakeaways: [
      { heading: 'Bilgisayarın Sahibi Olmak', text: 'Zorunlu çevrimiçi hesap, reklam önerisi ve istenmeyen güncelleme baskısı olmadan sistemi tam kontrol altında kullanma.' },
      { heading: 'Şeffaflık ve Gizlilik', text: 'Açık kaynaklı temel katmanlar sayesinde arka plan veri akışı denetlenebilir ve varsayılan mahremiyet korunur.' },
      { heading: 'Mühendislik Verimliliği', text: 'Terminal otomasyonu ve tek komutlu merkezi paket yöneticileri (APT/DNF/Pacman/Flatpak) günlük çalışmayı ciddi hızlandırır.' },
    ],
    commands: [
      { label: 'Tek komutla tüm güncelleme', command: 'sudo apt update && sudo apt upgrade && flatpak update', note: 'Sistem, kütüphaneler ve uygulamaları aynı anda günceller.' },
    ],
    qas: [
      { q: 'Geleceğin mühendisleri için Linux neden büyük avantaj sağlar?', a: 'Sunucu, bulut, Docker/Kubernetes ve siber güvenlik dünyasının büyük bölümü Linux üzerinde çalıştığı için günlük kullanım doğrudan mesleki refleks kazandırır.' },
    ],
  },
  {
    id: 'vid-2027-linux',
    kbEntryId: 'kb_yusuf_ipek_2027_linuxun_yili',
    title: '2027 Linux’un Yılı Olacak',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=qZyaFqv5a8M',
    summary:
      'Yapay zeka ajanlarının Linux uyumu ve güvenlik riskleri, AI ile sürücü geliştirme, Affinity/üretim yazılımları, Torvalds ve AI tartışması, Steam’de Linux yükselişi, anti-cheat (Fortnite/Riot/GTA/Apex), RAM krizi, Windows 10 sonrası seçenekler ve Fransa/Almanya kamu geçişleri.',
    hasPublishedChapters: true,
    chapters: [
      { time: '00:00', label: 'Giriş' },
      { time: '00:26', label: 'Yapay zeka ajanları Linux’u neden seviyor?' },
      { time: '01:02', label: 'Mikrofon ve Steam Deck ayarları' },
      { time: '01:49', label: 'Yapay zekayla Linux sürücüsü yazmak' },
      { time: '02:29', label: 'Dikte ve OBS kumandam' },
      { time: '03:05', label: 'Affinity’nin Linux sürümü' },
      { time: '04:58', label: 'Torvalds ve yapay zeka tartışması' },
      { time: '05:39', label: 'Steam’de Linux’un yükselişi' },
      { time: '06:27', label: 'Fortnite Linux’ta nasıl çalışıyor?' },
      { time: '07:06', label: 'Riot neden Linux’u engelliyor?' },
      { time: '08:13', label: 'GTA Online ve Apex Legends' },
      { time: '08:39', label: 'Microsoft neden geri adım atıyor?' },
      { time: '09:48', label: 'RAM krizi Windows’u nasıl etkiliyor?' },
      { time: '10:25', label: 'Türkiye’de ve dünyada Linux kullanımı' },
      { time: '10:43', label: 'Windows 10 kullanıcılarının seçenekleri' },
      { time: '11:20', label: 'Fransa ve Almanya’da açık kaynağa geçiş' },
      { time: '12:13', label: 'Bu kez ne farklı?' },
      { time: '12:52', label: 'Yapay zeka ajanlarının güvenlik riskleri' },
      { time: '13:18', label: '2027 için Linux tahminlerim' },
    ],
    keyTakeaways: [
      { heading: 'AI Ajanları & CLI', text: 'Metin tabanlı ayarlar, güçlü shell/boru hattı araçları ve deterministik ortam Linux’u otomasyon ve AI ajanları için doğal merkez yapar.' },
      { heading: 'Güvenlik Riskleri', text: 'Otomatik komut çalıştıran ajanlar tam sudo yetkisiyle bırakılmamalı; konteyner, sanal makine veya sandbox yalıtımı uygulanmalıdır.' },
      { heading: 'Kamu & Donanım', text: 'RAM tüketimi ve Windows 10 destek sonu karşısında hafif Linux dağıtımları ile Fransa/Almanya gibi kamu geçişleri ivme kazanıyor.' },
    ],
    commands: [],
    qas: [
      { q: 'Yapay zeka ajanlarını Linux’ta güvenle çalıştırmanın altın kuralı nedir?', a: 'En az yetki ilkesi uygulanmalı; root/sudo sınırlandırılmalı ve işlemler izole konteyner/VM içinde yürütülmelidir.' },
    ],
  },
  {
    id: 'vid-arch-linux',
    kbEntryId: 'kb_yusuf_ipek_arch_linux_sartla',
    title: 'Herkes Arch Linux Kullanmalı (bir şartla)',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=j5lgBIyeMIE',
    summary:
      'Arch Linux’u diğer dağıtımlardan ayıran KISS felsefesi, yuvarlanan sürüm (rolling release), Pacman, AUR (PKGBUILD) ve Arch Wiki gücü; hangi şartla herkese önerildiği ve uzun vadeli günlük kullanım deneyimi.',
    hasPublishedChapters: true,
    chapters: [
      { time: '00:00', label: 'Giriş' },
      { time: '00:27', label: 'Arch neyi farklı yapıyor?' },
      { time: '05:41', label: 'Neden herkes kullanmalı?' },
      { time: '10:00', label: 'Ben neden Arch kullanıyorum?' },
    ],
    keyTakeaways: [
      { heading: 'KISS & Rolling Release', text: 'Yalnızca ihtiyaç duyulan bileşenlerle yalın kurulum ve büyük sürüm beklemeden sürekli güncel çekirdek/yazılım akışı.' },
      { heading: 'Pacman, AUR & Arch Wiki', text: 'Hızlı paket yönetimi, topluluk tarif deposu AUR (PKGBUILD inceleme şartıyla) ve tüm Linux ekosisteminin en zengin bilgi kaynağı.' },
      { heading: 'Snapshot Güvenliği', text: 'Güncelleme öncesi Btrfs + Snapper veya Timeshift ile otomatik anlık görüntü almak rolling release riskini en aza indirir.' },
    ],
    commands: [
      { label: 'Arch sistem güncelleme ve artık temizlik', command: 'sudo pacman -Syu\npacman -Qtdq', note: 'Tüm sistemi günceller ve kullanılmayan bağımlılıkları listeler.' },
    ],
    qas: [
      { q: 'AUR paketlerini kurmadan önce neye dikkat edilmelidir?', a: 'AUR topluluk tarifleri içerdiğinden indirme kaynağı ve PKGBUILD betiği mutlaka gözden geçirilmelidir.' },
    ],
  },
  {
    id: 'vid-kali-linux',
    kbEntryId: 'kb_yusuf_ipek_kali_linux_inceleme',
    title: 'Linux Kullanıcısının Gözünden Kali Linux',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=_7M5l1LsQeo',
    summary:
      'Günlük masaüstü Linux kullanıcısı perspektifiyle Kali Linux incelemesi: resmi imajlar, sistemi başlatma, RAM ve disk tüketimi, ön yüklü siber güvenlik araç kategorileri ve Kali Tweaks yapılandırma aracı.',
    hasPublishedChapters: true,
    chapters: [
      { time: '0:00', label: 'Giriş' },
      { time: '0:59', label: 'Websitesine göz atıyoruz' },
      { time: '4:25', label: 'Sistemi başlatıyoruz' },
      { time: '5:57', label: 'RAM ve Disk Kullanımı' },
      { time: '6:51', label: 'Kali araçlarına göz atıyoruz.' },
      { time: '9:26', label: 'Kali Tweaks Aracı' },
      { time: '12:33', label: 'Kapanış' },
    ],
    keyTakeaways: [
      { heading: 'Doğru Kullanım Ortamı', text: 'Kali günlük ana işletim sistemi değil; izole sanal makine (VM) veya Live USB üzerinde çalışan sızma testi/eğitim dağıtımıdır.' },
      { heading: 'Kali Tweaks & Metapaketler', text: 'TUI menüsünden metapaket grupları (core/top10/web), Bash/Zsh kabuk seçimi ve sanal makine ayarları tek ekranda yönetilir.' },
      { heading: 'Etik & Yasal Çerçeve', text: 'Güvenlik araçları yalnızca yetkili ve izinli laboratuvar ortamlarında (kendi VM ağı, eğitim platformları) kullanılmalıdır.' },
    ],
    commands: [
      { label: 'Kali Tweaks ve tam güncelleme', command: 'kali-tweaks\nsudo apt update && sudo apt full-upgrade', note: 'Yapılandırma menüsünü açar ve sistemi eksiksiz günceller.' },
    ],
    qas: [
      { q: 'Kali Linux neden VM içinde önerilir?', a: 'Ana sistemi riske atmamak, snapshot ile hızlı geri dönebilmek ve güvenlik testlerini izole laboratuvar ağında tutmak için.' },
    ],
  },
  {
    id: 'vid-yeni-sisteme-arch',
    kbEntryId: 'kb_yusuf_ipek_yeni_sisteme_arch_kurulum',
    title: 'Yeni Sisteme Arch Linux Kuruyorum',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=Xnm-gyN-EzM',
    summary:
      'Yeni toplanan donanıma sıfırdan Arch Linux kurulum günlüğü: GPU/CPU/RAM/SSD tercihleri, ilk başlatma, kurulumda çıkan hata ve çözümü, 10 kat hızlanan render deneyimi ve oyun gözlemleri.',
    hasPublishedChapters: true,
    chapters: [
      { time: '0:00', label: 'Giriş' },
      { time: '0:17', label: 'Neden AMD değil?' },
      { time: '2:38', label: 'Neden 4000 serisi değil?' },
      { time: '3:40', label: 'İşlemcim' },
      { time: '4:38', label: 'RAM' },
      { time: '5:00', label: 'SSD' },
      { time: '6:46', label: 'İlk başlatma' },
      { time: '7:01', label: 'Arch kuruyoruz' },
      { time: '10:35', label: 'Hatayla karşılaşıyoruz' },
      { time: '13:02', label: 'Yeni sistem izlenimleri' },
      { time: '13:48', label: 'Render 10 kat hızlandı' },
      { time: '15:51', label: 'Oyun' },
      { time: '16:54', label: 'Kapanış' },
    ],
    keyTakeaways: [
      { heading: 'Donanım & UEFI Hazırlığı', text: 'GPT disk tablosu, EFI bölümü, yeterli NVMe/RAM planlaması ve ekran kartına uygun sürücü/donanım hızlandırma seçimi.' },
      { heading: 'Hata Çözüm Disiplini', text: 'Kurulum hatasında Live USB + arch-chroot ile günlükleri inceleyip Arch Wiki rehberiyle hedefe yönelik düzeltme yapılır.' },
      { heading: 'Render & Oyun Performansı', text: 'Doğru GPU hızlandırma (NVENC/VA-API) yapılandırması render sürelerini dramatik biçimde düşürür ve yüksek oyun akıcılığı sağlar.' },
    ],
    commands: [
      { label: 'UEFI, disk ve GPU kontrolü', command: 'ls /sys/firmware/efi/efivars\nlsblk -f\nlspci -k | grep -EA3 "VGA|3D|Display"', note: 'Kurulum ve sürücü doğrulama için temel kontroller.' },
    ],
    qas: [
      { q: 'Kurulum sonrası sistem açılmazsa ne yapılır?', a: 'Live USB üzerinden bölümleri bağlayıp arch-chroot ile kurulu sisteme girerek önyükleyici veya sürücü yapılandırması onarılır.' },
    ],
  },
  {
    id: 'vid-linux-paketleri',
    kbEntryId: 'kb_yusuf_ipek_linux_paketleri',
    title: 'Linux Paketlerini Anlayalım - DEB RPM Snap Flatpak AppImage AUR',
    author: 'Yusuf İpek',
    url: 'https://youtu.be/3MVgOnBPvGM',
    summary:
      'Geleneksel dağıtım paketleri (DEB, RPM), taşınabilir AppImage, yalıtılmış evrensel Flatpak ve Snap ile Arch topluluk deposu AUR arasındaki farkları ve seçim kriterlerini net biçimde karşılaştırır.',
    hasPublishedChapters: true,
    chapters: [
      { time: '0:00', label: 'Giriş' },
      { time: '0:38', label: 'Geleneksel Paket Formatı' },
      { time: '2:42', label: 'AppImage' },
      { time: '5:27', label: 'Flatpak' },
      { time: '7:36', label: 'Snap' },
      { time: '9:10', label: 'AUR' },
      { time: '10:30', label: 'Kapanış' },
    ],
    keyTakeaways: [
      { heading: 'DEB / RPM / Pacman', text: 'Sistem kütüphanelerini paylaştığı için en hafif ve en hızlı çalışan geleneksel dağıtım formatlarıdır.' },
      { heading: 'Flatpak vs Snap', text: 'Flatpak açık ekosistem (Flathub) ve Flatseal izin denetimiyle masaüstünde öne çıkar; Snap Ubuntu varsayılanı olup otomatik güncellenir.' },
      { heading: 'AppImage & AUR', text: 'AppImage tek dosyadan kurulumsuz çalışır; AUR ise Arch’ta PKGBUILD tarifleriyle dev yazılım havuzu sunar (inceleme şartıyla).' },
    ],
    commands: [
      { label: 'Paket formatları hızlı kurulum', command: 'sudo apt install paket_adi\nsudo dnf install paket_adi\nflatpak install flathub app.id\nchmod +x uygulama.AppImage', note: 'DEB, RPM, Flatpak ve AppImage kullanım örnekleri.' },
    ],
    qas: [
      { q: 'Flatpak ve Snap neden DEB/RPM’den daha fazla yer tutar?', a: 'Farklı dağıtımlarda çakışmadan çalışabilmek için kendi runtime/bağımlılık katmanlarını beraberinde getirdikleri için.' },
    ],
  },
  {
    id: 'vid-kurulum-sonrasi-14',
    kbEntryId: 'kb_yusuf_ipek_linux_kurulum_sonrasi_14',
    title: 'Linux Kurulumu Sonrası 14 ÖNERİ',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=W51HStJmna8&t=12s',
    refTimestampLabel: '0:12 (t=12s)',
    summary:
      'Yeni kurulan Linux sistemde hemen yapılması önerilen 14 adım: güncelleme, NVIDIA sürücüsü, Flatpak, Distrobox, hızlı mirror, Timeshift yedekleme, Steam/Lutris/Heroic, Bottles, medya kodekleri, güvenlik duvarı, NinitArch, TLP-UI, BleachBit ve ananicy-cpp.',
    hasPublishedChapters: false,
    chapters: [],
    keyTakeaways: [
      { heading: 'Temel Kurulum (1–6)', text: 'Sistem güncelleme, NVIDIA sürücü, Flatpak (Flathub), Distrobox, hızlı paket yansısı (mirror) ve Timeshift/Snapper yedekleme.' },
      { heading: 'Oyun & Medya (7–9)', text: 'Steam/Lutris/Heroic kurulumu, Windows uygulamaları için Bottles ve eksik video/ses kodeklerinin yüklenmesi.' },
      { heading: 'Güvenlik & Performans (10–14)', text: 'UFW/firewall açma, NinitArch, dizüstü için TLP-UI güç yönetimi, BleachBit temizlik ve ananicy-cpp öncelik optimizasyonu.' },
    ],
    commands: [
      { label: 'Güncelleme, Flathub ve UFW', command: 'sudo apt update && sudo apt upgrade -y\nflatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo\nsudo ufw default deny incoming && sudo ufw enable', note: 'Kurulum sonrası ilk güvenlik ve uygulama hazırlığı.' },
    ],
    qas: [
      { q: 'Distrobox ne işe yarar?', a: 'Ana sistemi bozmadan konteyner içinde başka Linux dağıtımlarının araç ve paketlerini doğrudan çalıştırmaya yarar.' },
    ],
  },
  {
    id: 'vid-can-deger-10-dagitim',
    kbEntryId: 'kb_can_deger_en_iyi_10_linux_dagitimi',
    title: 'BU LINUX’LAR WINDOWS’U SİLDİRİR! | EN İYİ 10 DAĞITIM',
    author: 'Can Değer',
    url: 'https://www.youtube.com/watch?v=1jivOYPCj5U',
    summary:
      'Windows’a alternatif en iyi 10 Linux dağıtımı incelemesi: Ubuntu, Linux Mint, Fedora, Debian, Arch Linux, openSUSE, elementary OS, Pop!_OS, Zorin OS ve bonus olarak güvenlik odaklı Kali/Parrot.',
    hasPublishedChapters: true,
    chapters: [
      { time: '0:00', label: 'Giriş: Popüler Bir Soru' },
      { time: '0:26', label: 'Linux’un Önemi ve Popülaritesi' },
      { time: '1:14', label: 'Kişisel Anı: Caldera Linux' },
      { time: '3:31', label: 'Ubuntu' },
      { time: '4:39', label: 'Linux Mint: Kullanıcı Dostu Seçenek' },
      { time: '5:43', label: 'Fedora: Güvenilir ve Özellik Zengini' },
      { time: '7:18', label: 'Debian: Kararlı ve Güvenilir' },
      { time: '7:34', label: 'Arch Linux: Deneyimli Kullanıcılar için' },
      { time: '7:51', label: 'openSUSE: Toplum Destekli ve Özellik Zengini' },
      { time: '9:07', label: 'elementary OS: Minimalist ve Şık' },
      { time: '9:18', label: 'Pop!_OS: Geliştiriciler ve Yaratıcılar için' },
      { time: '9:47', label: 'Zorin OS: Windows’a Benzer Deneyim' },
      { time: '10:02', label: 'Bonus: Kali ve Parrot' },
      { time: '10:53', label: 'Neye Göre Seçim Yapmalısınız?' },
    ],
    keyTakeaways: [
      { heading: 'Başlangıç & Windows Benzeri', text: 'Linux Mint ve Zorin OS tanıdık düzen ve düşük öğrenme eşiğiyle geçişi kolaylaştırır.' },
      { heading: 'Geliştirici & Kararlılık', text: 'Ubuntu, Pop!_OS ve Fedora geliştirme/bulut iş akışlarında; Debian ve openSUSE uzun ömürlü kararlılıkta öne çıkar.' },
      { heading: 'Tam Kontrol & Güvenlik', text: 'Arch derin öğrenme ve özelleştirme içindir; Kali ve Parrot ise izole VM içinde siber güvenlik eğitimi için kullanılır.' },
    ],
    commands: [],
    qas: [
      { q: 'Dağıtım seçerken ilk hangi soruyu sormalısın?', a: 'Ana kullanım amacım ne (günlük ofis, yazılım geliştirme, oyun, sunucu veya siber güvenlik testi) ve donanımım hangi sürücüleri istiyor?' },
    ],
  },
  {
    id: 'vid-15-linux-programi',
    kbEntryId: 'kb_yusuf_ipek_15_linux_programi',
    title: 'Kullanmanız Gereken 15 Linux Programı',
    author: 'Yusuf İpek',
    url: 'https://www.youtube.com/watch?v=GGqbSWju8yI',
    summary:
      'Günlük kullanım, tasarım, ses/video kurgusu, not alma, dosya indirme ve oyun için önerilen 15 temel Linux programı (VLC, Kdenlive, GIMP, KDE Connect, LibreOffice, Blender, Obsidian, qBittorrent, XDM, Krita, Audacity, Lutris, Heroic, Pinta, EasyEffects).',
    hasPublishedChapters: true,
    chapters: [
      { time: '0:00', label: 'Giriş' },
      { time: '1:25', label: 'Alternatif programlar (15 Linux programı)' },
      { time: '7:37', label: 'Kapanış' },
    ],
    keyTakeaways: [
      { heading: 'Medya & Üretim', text: 'VLC, Kdenlive (kurgu), GIMP (fotoğraf), Krita (dijital çizim), Pinta (hızlı düzenleme), Blender (3B) ve Audacity (ses).' },
      { heading: 'Günlük & Verimlilik', text: 'LibreOffice, KDE Connect (telefon eşleme), Obsidian (Markdown not — özgür yazılım değil notuyla), qBittorrent ve XDM.' },
      { heading: 'Oyun & Ses İşleme', text: 'Lutris ve Heroic Games Launcher ile oyun kütüphaneleri; PipeWire üzerinde EasyEffects ile mikrofon/ekolayzır.' },
    ],
    commands: [],
    qas: [
      { q: 'GIMP, Krita ve Pinta arasındaki temel fark nedir?', a: 'Pinta basit/hızlı düzenleme, GIMP fotoğraf manipülasyonu, Krita ise sıfırdan dijital illüstrasyon ve boyama odaklıdır.' },
    ],
  },
  {
    id: 'vid-teknovya-archinstall',
    kbEntryId: 'kb_teknovya_12_dk_archinstall',
    title: '12 Dakikada Arch Linux Kurulumu! Sıfırdan Adım Adım Detaylı Rehber',
    author: 'Teknovya',
    url: 'https://www.youtube.com/watch?v=eAV1D9YJNd0',
    summary:
      'Resmi Arch ISO içinde gelen archinstall betiğiyle elle disk bölme ve chroot gerektirmeden disk, dosya sistemi (ext4/Btrfs), kullanıcı, masaüstü ortamı (DE), PipeWire ses ve NetworkManager ayarlarını dakikalar içinde tamamlama rehberi.',
    hasPublishedChapters: false,
    chapters: [],
    keyTakeaways: [
      { heading: 'archinstall Kolaylığı', text: 'TUI menü üzerinden dil, klavye, hızlı mirror, disk bölümleme, önyükleyici (GRUB/systemd-boot) ve masaüstü ortamı tek seferde yapılandırılır.' },
      { heading: 'Ağ ve Ön Kontrol', text: 'Kurulum öncesi UEFI modu ve internet bağlantısı (kablolu veya iwctl) mutlaka doğrulanmalıdır.' },
      { heading: 'Güvenli Kullanıcı & Ses', text: 'Günlük kullanım için sudo yetkili normal kullanıcı açılmalı; PipeWire ve NetworkManager profilden etkinleştirilmelidir.' },
    ],
    commands: [
      { label: 'UEFI, internet ve archinstall', command: 'ls /sys/firmware/efi/efivars\nping -c 3 archlinux.org\narchinstall', note: 'Live USB içinde resmi kurulum betiğini başlatır.' },
    ],
    qas: [
      { q: 'archinstall ile manuel kurulum arasındaki fark nedir?', a: 'archinstall disk bölme, fstab, önyükleyici ve masaüstü kurulumunu rehberli menüde otomatikleştirerek kurulumu 10–15 dakikaya indirir.' },
    ],
  },
  {
    id: 'vid-arctic-gercekten-linux',
    kbEntryId: 'kb_arctic_terminal_linux_gercekten_ogrenmek',
    title: 'Linux’u Gerçekten Öğrenmek (Çoğu Bildiğini Sanıyor)',
    author: 'Arctic Terminal',
    url: 'https://youtu.be/l-t_RNcFNS4',
    summary:
      'Komut ezberlemek yerine Linux’un mutfağını öğreten 19 bölümlü yol haritası: Nano/Vim, izinler, süreçler, /dev cihaz dosyaları, boot (GRUB & initramfs), dmesg, systemd, cron/timer otomasyonu, journalctl, IP/DNS ve rsync/scp yedekleme.',
    hasPublishedChapters: true,
    chapters: [
      { time: '00:00', label: 'Giriş' },
      { time: '00:31', label: 'Dağıtımlar ve Paket Yöneticileri' },
      { time: '02:04', label: 'Terminal ve Komut Mantığı' },
      { time: '02:44', label: 'Metin Editörleri (Nano & Vim)' },
      { time: '03:45', label: 'Kullanıcı Yönetimi ve Yetkiler' },
      { time: '04:30', label: 'Dosya İzinleri (Chmod/Chown)' },
      { time: '05:21', label: 'İşlemler (Process Management)' },
      { time: '06:05', label: 'Paket Yönetimi Derinlemesine' },
      { time: '06:42', label: 'Cihaz Yönetimi (/dev)' },
      { time: '07:27', label: 'Dosya Sistemi Hiyerarşisi' },
      { time: '08:03', label: 'Boot Süreci (GRUB & Initramfs)' },
      { time: '09:14', label: 'Kernel Mesajları ve Dmesg' },
      { time: '10:13', label: 'Init Sistemleri (Systemd)' },
      { time: '10:52', label: 'Cronjob ve Timer ile Otomasyon' },
      { time: '11:36', label: 'Log Yönetimi (Journalctl)' },
      { time: '12:27', label: 'Ağ Yapılandırması (IP & DNS)' },
      { time: '13:13', label: 'Yedekleme (Rsync & SCP)' },
      { time: '13:53', label: 'Pratik Yapabileceğiniz Kaynaklar' },
      { time: '15:00', label: 'Kapanış' },
    ],
    keyTakeaways: [
      { heading: 'Editörler & /dev', text: 'Nano hızlı başlangıç, Vim uzak sunucu hızı sağlar. /dev altındaki her blok/karakter aygıtı dosya mantığıyla yönetilir.' },
      { heading: 'Teşhis: dmesg & journalctl', text: 'Donanım/sürücü uyarıları dmesg ile, servis günlükleri ve zaman bazlı hatalar journalctl ile hızla yakalanır.' },
      { heading: 'Otomasyon & Yedekleme', text: 'Periyodik işlerde cron veya systemd timer; artımlı ve verimli yedeklemede scp yerine rsync öne çıkar.' },
    ],
    commands: [
      { label: 'dmesg, ağ ve rsync yedeği', command: 'sudo dmesg -T --level=err,warn | tail -n 20\nip a && ip r\nrsync -avz --progress ./notlar/ kullanici@sunucu:/yedek/notlar/', note: 'Çekirdek hatası inceleme, ağ kontrolü ve artımlı yedekleme.' },
    ],
    qas: [
      { q: 'Düzenli yedeklemede neden rsync tercih edilir?', a: 'Yalnızca değişen dosya/blokları aktardığı için ağ ve zaman tüketimini büyük ölçüde düşürür.' },
    ],
  },
];

export const LINUX_ICEBERG_LAYERS: IcebergLayer[] = [
  {
    id: 'tier-1',
    level: 1,
    name: 'Buzdağının Görünen Kısmı',
    subtitle: 'Herkesin bildiği popüler günlük GUI uygulamaları',
    tone: 'bg-[#FCF9FB] border-[#EFE7EC]',
    items: [
      { name: 'Firefox / Brave / Chrome', role: 'Günlük web tarayıcıları', category: 'İnternet' },
      { name: 'VLC / MPV', role: 'Her kodeği oynatan hafif medya oynatıcılar', category: 'Medya' },
      { name: 'LibreOffice', role: 'Writer, Calc ve Impress ofis paketi', category: 'Ofis' },
      { name: 'GIMP / Inkscape', role: 'Piksel ve vektör grafik tasarım', category: 'Tasarım' },
      { name: 'Thunderbird', role: 'Açık kaynaklı masaüstü e-posta istemcisi', category: 'İletişim' },
      { name: 'Telegram / Discord / Spotify', role: 'Günlük mesajlaşma ve müzik', category: 'İletişim' },
    ],
  },
  {
    id: 'tier-2',
    level: 2,
    name: 'Sığ Sular',
    subtitle: 'İş akışını hızlandıran verimlilik ve paylaşım araçları',
    tone: 'bg-[#FAF3F7] border-[#E8D7E2]',
    items: [
      { name: 'Obsidian / Logseq / Joplin', role: 'Markdown tabanlı not ve bilgi ağı', category: 'Not' },
      { name: 'KDE Connect', role: 'Telefon–bilgisayar dosya, bildirim ve pano eşleme', category: 'Bağlantı' },
      { name: 'LocalSend', role: 'Yerel ağda hızlı ve şifreli dosya aktarımı', category: 'Bağlantı' },
      { name: 'Syncthing', role: 'Bulutsuz, cihazlar arası sürekli klasör eşitleme', category: 'Senkron' },
      { name: 'GParted / GNOME Disks', role: 'Grafiksel disk bölümleme ve biçimlendirme', category: 'Disk' },
      { name: 'Flameshot / OBS Studio', role: 'Ekran görüntüsü işaretleme ve kayıt/yayın', category: 'Üretim' },
      { name: 'qBittorrent', role: 'Açık kaynaklı, reklamsız indirme istemcisi', category: 'İndirme' },
    ],
  },
  {
    id: 'tier-3',
    level: 3,
    name: 'Orta Katman',
    subtitle: 'İçerik üretimi, güvenlik, geliştirme ve pencere yöneticileri',
    tone: 'bg-[#F5E9F0] border-[#DFC4D4]',
    items: [
      { name: 'Kdenlive / Audacity / Blender', role: 'Video kurgu, ses düzenleme ve 3B modelleme', category: 'Üretim' },
      { name: 'Flatseal', role: 'Flatpak uygulama izinlerini görsel kısıtlama', category: 'Güvenlik' },
      { name: 'Gufw / ClamTk', role: 'UFW güvenlik duvarı ve isteğe bağlı tarama', category: 'Güvenlik' },
      { name: 'Remmina', role: 'RDP, VNC ve SSH uzak masaüstü istemcisi', category: 'Ağ' },
      { name: 'VS Code / Neovim / Emacs', role: 'Modern ve modal kod editörleri', category: 'Geliştirme' },
      { name: 'i3 / Bspwm / Hyprland', role: 'Klavye odaklı döşemeli pencere yöneticileri', category: 'Masaüstü' },
      { name: 'Heroic / Lutris / ProtonUp-Qt', role: 'Oyun başlatıcıları ve Proton-GE yönetimi', category: 'Oyun' },
    ],
  },
  {
    id: 'tier-4',
    level: 4,
    name: 'Derin Sular',
    subtitle: 'Terminal (CLI) ve metin tabanlı (TUI) güç araçları',
    tone: 'bg-[#EFE0E9] border-[#D4B1C5]',
    items: [
      { name: 'awk / sed / grep', role: 'Klasik metin işleme, arama ve dönüştürme üçlüsü', category: 'CLI' },
      { name: 'fzf', role: 'Dosya, geçmiş ve çıktılar için bulanık arama', category: 'CLI' },
      { name: 'htop / btop / fastfetch', role: 'Canlı süreç/kaynak izleme ve sistem kartı', category: 'TUI' },
      { name: 'ranger / nnn / Yazi', role: 'Klavye odaklı terminal dosya yöneticileri', category: 'TUI' },
      { name: 'curl / wget / nmap / tcpdump', role: 'HTTP istekleri, ağ keşfi ve paket yakalama', category: 'Ağ' },
      { name: 'tmux / screen', role: 'Kalıcı ve bölünmüş terminal oturum yöneticileri', category: 'CLI' },
    ],
  },
  {
    id: 'tier-5',
    level: 5,
    name: 'En Dip Katman',
    subtitle: 'Çekirdek geliştirme, hata ayıklama ve sistem mühendisliği',
    tone: 'bg-[#2A1C28] border-[#4A3046] text-white',
    items: [
      { name: 'make menuconfig · GCC / Clang', role: 'Özel Linux çekirdeği derleme araç zinciri', category: 'Çekirdek' },
      { name: 'strace / gdb / perf', role: 'Sistem çağrısı, hata ayıklama ve performans profili', category: 'Debug' },
      { name: 'Btrfs / ZFS / LVM', role: 'Snapshot, bütünlük ve esnek depolama katmanları', category: 'Depolama' },
      { name: 'nftables / iptables', role: 'Çekirdek düzeyi paket filtreleme ve yönlendirme', category: 'Güvenlik' },
      { name: 'Magic SysRq', role: 'Kilitlenen sistemi güvenli kurtarma tuş dizileri', category: 'Kurtarma' },
    ],
  },
];
