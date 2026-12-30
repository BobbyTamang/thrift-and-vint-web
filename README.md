# Thrift & Vint: thrift and vintage clothing store

Next.js frontend with form state management and validation.

## Run

    npm install
    npm run dev

Open http://localhost:3000

## Pages

`/` (home), `/register`, `/login`, `/forget-password`

## Stack

Next.js, TypeScript, Tailwind CSS, react-hook-form, class-validator.

## Structure

- `app/`: routes and layouts
- `components/auth/`: one form component per page
- `components/`: navbar, account page layout, form field, buttons
- `lib/dto/`: validation classes

A valid form shows "Ready to send to backend". There is no backend yet.
