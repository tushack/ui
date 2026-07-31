# JuniorLabs Login - Next.js

Responsive single-screen JuniorLabs login UI built with the Next.js App Router.

## Included changes

- Removed the trust/statistics section.
- Removed Google login and the divider.
- Mobile view shows only the logo and login UI; the learning illustration is hidden.
- All CSS font weights are 600 or lower.
- Uses the JuniorLabs logo image extracted from the supplied reference.
- Desktop and mobile layouts are locked to one viewport without page scrolling.
- Includes Next.js metadata for SEO.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Backend integration

Connect the login API inside:

`app/components/JuniorLabsLogin.jsx` → `handleSubmit`

Update these routes as needed:

- `/forgot-password`
- `/create-account`
