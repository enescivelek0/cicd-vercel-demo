# 🚀 CI/CD Öğrenme Projesi

**🔗 Canlı demo: https://cicd-vercel-demo-blond.vercel.app**

CI/CD'yi **yaparak** öğrenmek için hazırlanmış küçük bir proje. İçinde basit bir görev listesi uygulaması var. Asıl öğreneceğin şey ise bu uygulamanın **otomatik olarak test edilip yayına alınması**.

---

## CI/CD nedir? (30 saniyede)

- **CI (Continuous Integration):** Koda her değişiklik geldiğinde testler **otomatik** çalışır. Bir şey bozulduysa hemen görürsün.
- **CD (Continuous Deployment):** Değişiklik `main` branch'ine girince site **otomatik** olarak yayına alınır. Elle sunucuya dosya atmana gerek kalmaz.

## Bu projede nasıl çalışıyor?

```
 Sen kodu değiştirip GitHub'a gönderirsin (push)
                    │
        ┌───────────┴────────────┐
        ▼                        ▼
  GitHub Actions (CI)        Vercel (CD)
  ✔ format kontrolü          • PR ise    → önizleme linki
  ✔ lint                     • main ise  → canlı site güncellenir
  ✔ testler
  ✔ build
```

Sağ üstteki küçük rozet (ör. `production · c80c623`), şu an **hangi commit'in** yayında olduğunu gösterir.

---

## 🧑‍💻 Kendin dene (5 dakika, kurulum gerektirmez)

1. Sağ üstteki **Fork** butonuna basıp repoyu kendi hesabına kopyala.
2. [vercel.com/new](https://vercel.com/new) adresine git, GitHub ile giriş yap ve fork'unun yanındaki **Import**'a bas.
3. Hiçbir ayara dokunmadan **Deploy**'a bas. Bu kadar, siten yayında 🎉

Artık `main`'e gönderdiğin her değişiklik siteni otomatik olarak güncelleyecek.

> 💡 Bilgisayarına bir şey kurmak istemiyorsan, GitHub'da herhangi bir dosyayı açıp ✏️ (kalem) ikonuyla tarayıcıdan düzenleyebilirsin.

---

## 🎯 Alıştırmalar

**1. Önizleme (preview) linki al**
`src/style.css` dosyasında `--accent` rengini değiştir. Kaydederken **"Create a new branch"** seçeneğini işaretleyip PR aç. Birkaç saniye sonra Vercel PR'a bir önizleme linki yazacak. Canlı site ise değişmeyecek.
👉 Örnek: [PR #1](https://github.com/enescivelek0/cicd-vercel-demo/pull/1)

**2. CI'ın hatayı yakaladığını gör**
`src/lib/todos.ts` içinde `MAX_TEXT_LENGTH = 120` satırını `5` yap ve PR aç. PR'daki ✔ işaretinin ❌'ye döndüğünü göreceksin. CI tam olarak bunun için var.

**3. Bozuk kodun canlıya gitmesini engelle**
GitHub'da **Settings → Branches → Add rule** yolunu izle, `main` yaz ve **"Require status checks to pass"** seçeneğini aç. Artık testleri geçmeyen bir PR merge edilemez.

**4. Geri al (rollback)**
Vercel'de **Deployments** sekmesine git, eski bir deploy'un yanındaki **⋯** menüsünden **Instant Rollback** seç. Site saniyeler içinde eski haline döner.

---

## 📁 Önemli dosyalar

| Dosya                         | Ne işe yarar                                             |
| ----------------------------- | -------------------------------------------------------- |
| `.github/workflows/ci-cd.yml` | ⭐ **CI'ın kendisi.** Her push'ta ne çalışacağını yazar. |
| `src/lib/todos.test.ts`       | Testler (CI bunları çalıştırır)                          |
| `src/lib/todos.ts`            | Uygulamanın mantığı                                      |
| `vercel.json`                 | Vercel'in projeyi nasıl build edeceği                    |

## 💻 Bilgisayarında çalıştırmak istersen

[Node.js](https://nodejs.org) kurulu olmalı.

```bash
npm install     # bağımlılıkları yükle
npm run dev     # http://localhost:5173 adresinde aç
npm test        # testleri çalıştır
```

<details>
<summary>🔧 İleri seviye: deploy'u da GitHub Actions'tan yapmak</summary>

Şu an deploy'u Vercel'in GitHub entegrasyonu yapıyor. Deploy'u tamamen kendi kontrolüne almak istersen:

1. `vercel.json` dosyasına `"git": { "deploymentEnabled": false }` ekle.
2. GitHub'da **Settings → Secrets → Actions** altına `VERCEL_TOKEN`, `VERCEL_ORG_ID` ve `VERCEL_PROJECT_ID` secret'larını ekle.
3. Workflow'a, CI'dan sonra çalışan (`needs: ci`) bir job yaz: `vercel pull` → `vercel build` → `vercel deploy --prebuilt --prod`

Böylece testler geçmeden deploy hiç başlamaz.

</details>
