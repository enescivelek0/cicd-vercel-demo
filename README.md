# CI/CD Öğrenme Projesi · Vite + TypeScript + GitHub Actions + Vercel

Basit bir görev listesi uygulaması. Asıl amaç uygulamanın kendisi değil, onu **otomatik test edip yayına alan pipeline**.

```
   Pull Request / branch push                 main'e merge
            │                                       │
   ┌────────▼─────────┐  paralel  ┌────────────────▼──────────────┐
   │ GitHub Actions CI│◀────────▶│ Vercel build & deploy          │
   │ lint·tip·test    │           │ PR → Preview  ·  main → Prod   │
   └──────────────────┘           └───────────────────────────────┘
   CI kırmızıysa PR merge edilemez (branch protection) → prod'a kırık kod gitmez
```

## Proje yapısı

| Dosya                         | Ne işe yarar                                            |
| ----------------------------- | ------------------------------------------------------- |
| `src/lib/todos.ts`            | İş mantığı (saf fonksiyonlar)                           |
| `src/lib/todos.test.ts`       | Vitest testleri (CI'da çalışır)                         |
| `src/main.ts`                 | Arayüz / DOM kodu                                       |
| `.github/workflows/ci-cd.yml` | **Pipeline'ın kendisi**                                 |
| `vercel.json`                 | Vercel ayarı (Vercel'in kendi otomatik deploy'u kapalı) |
| `.nvmrc`                      | Node sürümü (lokal ve CI aynı sürümü kullansın diye)    |

## 1) Lokal'de çalıştır

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # testler
npm run lint       # lint
npm run build      # production build → dist/
```

## 2) Kurulum (bu repo için yapıldı)

1. Kod GitHub'a push edildi → Actions sekmesinde CI çalışır.
2. Vercel'de **Add New → Project → Import** ile repo bağlandı → Vercel her push'ta otomatik deploy eder.

Sıfırdan kendin yapmak istersen: repoyu GitHub'a push et, vercel.com/new adresinden import et. Hepsi bu.

## 3) CI'ı deploy'a "kapı" yap

Şu an CI ve Vercel paralel çalışıyor. CI'ın gerçekten bir kapı olması için:

- **GitHub → Settings → Branches → Add rule** → `main` için _"Require status checks to pass"_ → `Lint · Test · Build` seç. Testi geçmeyen PR merge edilemez, yani production'a gidemez.
- (İsteğe bağlı) **Vercel → Project → Settings → Deployment Checks** altında GitHub Actions check'ini ekle. Böylece CI geçmeden yeni sürüm production domain'ine terfi etmez.

## 4) Alıştırmalar (asıl öğrenme burada)

**Alıştırma 1 · Preview deploy**

```bash
git checkout -b yeni-ozellik
# style.css'te --accent rengini değiştir
git commit -am "renk değişikliği" && git push -u origin yeni-ozellik
```

GitHub'da PR aç. CI çalışacak, Vercel bot'u da PR'a bir **preview linki** yorumu yazacak. Canlı site ise değişmeyecek.

**Alıştırma 2 · CI'ın deploy'u durdurması**
`todos.ts` içinde `MAX_TEXT_LENGTH` değerini `5` yap ve PR'a push et. Testler kırmızıya dönecek ve (branch protection açıksa) PR merge edilemeyecek. CI'ın asıl amacı bu.

**Alıştırma 3 · GitHub Actions ile deploy (ileri seviye)**
Vercel'in otomatik deploy'unu kapatıp (`vercel.json` → `"git": { "deploymentEnabled": false }`) deploy'u Actions içinden Vercel CLI ile yap: `vercel pull` → `vercel build` → `vercel deploy --prebuilt`. Bunun için `VERCEL_TOKEN`, `VERCEL_ORG_ID` ve `VERCEL_PROJECT_ID` secret'larını kendin eklemen gerekir. Böylece deploy, CI'a `needs:` ile bağlanır.

**Alıştırma 4 · Rollback**
Vercel → Deployments ekranında eski bir production deploy'unu seçip **Instant Rollback** yap. CD'nin bir faydası da hızlı geri dönüş.

**Alıştırma 5 · Kendi testini yaz**
Örneğin `editTodo(todos, id, newText)` fonksiyonu ekle. Önce testini yaz (TDD), sonra fonksiyonu yaz ve PR aç.

**Hangi sürüm yayında?** Sağ üstteki rozet, Vercel ortamını (`preview` / `production`) ve commit SHA'sını gösterir. Hangi commit'in yayında olduğunu buradan görebilirsin.
