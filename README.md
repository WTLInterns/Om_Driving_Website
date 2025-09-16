# New OM Driving School - Website

This is a static website built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Getting Started

Follow these steps to get the development server running.

### 1. Install Dependencies

First, you need to install the necessary packages. Open your terminal and run:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Run the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 3. Build for Production (Static Export)

This project is configured for a static export. To build the static files, run:

```bash
npm run build
```

This will create an `out` folder in your project root containing the static HTML, CSS, and JavaScript files for your website. You can deploy this `out` folder to any static hosting provider.

## Project Structure

- **/app**: Contains all the pages and the main layout of the application.
  - `layout.tsx`: The root layout, including Navbar and Footer.
  - `page.tsx`: The Home page.
  - `/services`: The Services page.
  - `/driving-class`: The Driving Class details page.
  - `/inquiry`: The Inquiry form page.
  - `/contact`: The Contact Us page.
- **/components**: Contains all the reusable React components.
  - `Navbar.tsx`, `Footer.tsx`, `Hero.tsx`, etc.
- **/public**: Contains static assets like images and icons.
- `tailwind.config.ts`: Configuration file for Tailwind CSS.
- `next.config.mjs`: Configuration file for Next.js. Note the `output: 'export'` setting for static site generation.

## Customization

- **Colors & Theme**: Modify `tailwind.config.ts` to change the color palette, fonts, and other design tokens.
- **Content**: Edit the content directly within the page files in the `/app` directory and components in the `/components` directory.
- **Inquiry Form**: The form in `components/InquiryForm.tsx` currently has a dummy handler. See the comments within the file for instructions on how to connect it to services like EmailJS, Formspree, or your own backend API.
- **Contact Details**: Update phone numbers, email addresses, and the Google Maps `iframe` source in `/app/contact/page.tsx` and `components/Footer.tsx`.
