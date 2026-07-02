# What Is Weather

  

What Is Weather, şehirleri aratarak anlık hava durumu bilgisi ve gelecek günlerin tahminlerini gösteren modern bir React uygulamasıdır. Vite tabanlı bu proje, kullanıcı dostu bir arayüz ile hava durumu verilerini hızlı ve anlaşılır şekilde sunar.

  

## Proje Hakkında

  

Bu proje, kullanıcıların bir şehir adı girerek o şehrin:

  

- Anlık hava durumu bilgilerini

- Sıcaklık değerlerini

- Hava koşulu görsellerini

- 5 günlük hava tahminlerini

  

görmelerini sağlar. OpenWeatherMap API entegrasyonu sayesinde gerçek zamanlı veri çekimi yapılmaktadır.

  

## Özellikler

  

- Şehir arama ile hava durumu sorgulama

- Anlık sıcaklık ve hava durumu bilgisi gösterimi

- 5 günlük tahmin listesi

- Lottie animasyonları ile görsel zenginlik

- Modern ve responsive kullanıcı arayüzü

- React Context yapısı ile şehir yönetimi

  

## Kullanılan Teknolojiler

  

- React 19

- Vite

- JavaScript

- CSS Modules

- Axios

- React Icons

- Lottie React

- OpenWeatherMap API

- ESLint

  

## Ekran Görüntüsü

  
![Ekran Görüntüsü](https://github.com/HasanFiratKilic/what-is-weather/blob/main/weather.png?raw=true)

  

## Kurulum

  

Projeyi bilgisayarınıza kurmak için aşağıdaki adımları izleyin:

  

1. Projeyi klonlayın:

```bash

git clone <repo-url>

cd what-is-weather

```

  

2. Bağımlılıkları yükleyin:

```bash

npm install

```

  

3. Geliştirme sunucusunu başlatın:

```bash

npm run dev

```

  

4. Tarayıcınızda aşağıdaki adresi açın:

```text

http://localhost:5173

```

  

## Build İşlemi

  

Üretim sürümü oluşturmak için:

  

```bash

npm  run  build

```

  

## Proje Yapısı

  

```text

src/

App.jsx

App.module.css

components/

context/

CurrentWeather/

CWCard/

ForecastCard/

Forecasts/

```

  

## Not

  

Uygulama OpenWeatherMap API'sine bağlandığı için API isteğini kendi anahtarınızla güncelleyebilirsiniz. Proje içerisine .env.local adlı bir dosya oluşturup VITE_WEATHER_API_KEY={aldığınız API Key} ekleyin.

  


