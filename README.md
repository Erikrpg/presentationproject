# HexTech — Powerbank Rental

HexTech არის Powerbank-ის გაქირავების სერვისის დემო ვებპროექტი. მომხმარებელს შეუძლია გაეცნოს სერვისს, ნახოს სადგურების გალერეა, ხშირად დასმული კითხვები და პარტნიორობის განაცხადის ფორმა.

## გამოყენებული ტექნოლოგიები

- React + Vite
- JavaScript (JSX)
- Redux Toolkit + React Redux
- React Router DOM
- React Hook Form
- Yup + @hookform/resolvers
- React Leaflet + Leaflet
- Lucide React
- CSS
- Dark/Light Mode (თემის არჩევანი ინახება localStorage-ში)

## ინსტალაცია და გაშვება

Node.js-ის დაყენების შემდეგ, ტერმინალში გაუშვით:

```bash
npm install
npm run dev
```

Vite ტერმინალში გაჩვენებთ მისამართს (ჩვეულებრივ `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## პროექტის სტრუქტურა

```text
src/
├── app/
│   ├── App.jsx
│   └── store.js
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Layout.jsx
│   └── StationSlider.jsx
├── features/
│   ├── home/pages/HomePage.jsx
│   ├── contact/pages/ContactPage.jsx
│   ├── contact/data/faq.js
│   ├── partners/pages/PartnersPage.jsx
│   ├── partners/components/PartnerForm.jsx
│   ├── partners/schemas/partnerSchema.js
│   ├── partners/partnersSlice.js
│   └── gallery/pages/GalleryPage.jsx
├── routes/AppRoutes.jsx
├── data/stations.js
├── styles/global.css
└── main.jsx
```

## გვერდები

- `/` — მთავარი გვერდი და დაქირავების ინსტრუქცია
- `/contact` — საკონტაქტო ინფორმაცია და FAQ
- `/partners` — პარტნიორობის შეთავაზება, რუკა და განაცხადის ფორმა
- `/gallery` — სადგურების ფოტოები

## დამატებითი ფუნქციები

- გვერდის ქვედა ნაწილში გამოჩენილი „თავში დაბრუნება“ ღილაკი.
- პარტნიორობის ფორმის ვალიდაციის შემდეგ წარმატების შეტყობინება; მონაცემი ინახება Redux-ის მიმდინარე state-ში.
- Dark/Light Mode გადამრთველი Header-ში; არჩეული თემა ინახება ბრაუზერის localStorage-ში.
- Header-ში აქტიური გვერდის ვიზუალური მონიშვნა React Router-ის NavLink-ით.

## მნიშვნელოვანი შენიშვნები

- პარტნიორობის ფორმა ამოწმებს ველებს და აჩვენებს გვერდზე წარმატების შეტყობინებას. რეალური ელფოსტით გაგზავნისთვის საჭიროა backend ან ელფოსტის სერვისი.
- რუკაზე ნაჩვენებია სადემონსტრაციო ლოკაციები თბილისში და ისინი რეალური HexTech სადგურების მისამართებად არ უნდა ჩაითვალოს.
- საკონტაქტო არხებში გამოყენებულია დემო მონაცემები. პრეზენტაციამდე ჩაანაცვლეთ თქვენი რეალური ელფოსტით, ტელეფონითა და სოციალური ქსელების ბმულებით.
- ფოტოები იტვირთება Unsplash-ის წყაროებიდან ინტერნეტის საშუალებით; სურვილის შემთხვევაში ჩაანაცვლეთ `src/assets` საქაღალდეში შენახული საკუთარი ფოტოებით.

## GitHub-ზე ატვირთვა

```bash
git init
git add .
git commit -m "chore: initialize HexTech project"
```

შემდეგ შექმენით ახალი repository GitHub-ზე და მიჰყევით GitHub-ის მიერ ნაჩვენებ `git remote add origin` და `git push` ინსტრუქციებს.
