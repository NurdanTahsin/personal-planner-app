# Yapılacaklar Listesi Uygulaması ve Proje Özeti

Modern, sade ve mobil uyumlu bir yapılacaklar listesi uygulaması; React, TypeScript, Redux Toolkit ve Vite ile geliştirilmiştir.

## Temel Özellikler

- Görev ekleme
- Görev düzenleme
- Görev silme
- Görev tamamlama ve geri alma
- Filtreleme: Tümü, Aktif, Tamamlanan
- Boş liste durum mesajı
- Verilerin localStorage ile kalıcı tutulması
- Sade ve duyarlı arayüz

## Ekran Görüntüleri

### Ana görünüm

<p align="center">
  <img src="src/assets/images/empty.png" alt="Tamamlama ve düzenleme görünümü" width="640" />
</p>

### Tamamlama ve düzenleme görünümü

<p align="center">
  <img src="src/assets/images/main.png" alt="Ana görünüm" width="640" />
</p>

### Filtreleme görünümü

<p align="center">
  <img src="src/assets/images/filter.png" alt="Filtreleme görünümü" width="640" />
</p>

### Filtrede boş durum görünümü

<p align="center">
  <img src="src/assets/images/empty-filter.png" alt="Filtrede boş durum görünümü" width="640" />
</p>

## Kullanılan Teknolojiler

- React 19
- TypeScript
- Redux Toolkit
- React Redux
- React Icons
- Vite

## Kurulum

Projeyi yerel ortamda başlatmak için bağımlılıkları yükleyin:

```bash
npm install
```

## Çalıştırma

Geliştirme sunucusunu başlatmak için:

```bash
npm run dev
```

Üretim derlemesi oluşturmak için:

```bash
npm run build
```

Derlenmiş sürümü önizlemek için:

```bash
npm run preview
```

Kod kalitesini kontrol etmek için:

```bash
npm run lint
```

## Proje Yapısı

```text
src/
  components/
    Todo.tsx
    TodoCreate.tsx
    TodoList.tsx
  redux/
    store.tsx
    todoSlice.tsx
  types/
    Types.tsx
  assets/
    images/
      main.png
      filter.png
      empty.png
      empty-filter.png
  App.tsx
  App.css
  main.tsx
```

## Teknik Notlar

- Durum yönetimi Redux Toolkit ile merkezi olarak yapılır.
- Görev modeli `id`, `content` ve `completed` alanlarını içerir.
- Todo verileri `localStorage` içinde saklandığı için sayfa yenilense de korunur.
- Arayüz, küçük ekranlarda da rahat kullanılacak şekilde tasarlanmıştır.
