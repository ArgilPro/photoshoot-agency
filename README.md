# Visje - Photography & Videography Agency Next.js Template

![Visje Pictures Hero Section](https://i.imgur.com/your-screenshot.jpg) <!-- Replace with a screenshot of your hero section -->

**Visje** is a stunning, modern, and fully responsive landing page template built with Next.js and Tailwind CSS. It's designed for photographers, videographers, creative agencies, and anyone looking to showcase a portfolio with a captivating, animated interface.

---

### ✨ Key Features

* **Modern Tech Stack:** Built with **Next.js 14** (App Router) and **React**.
* **Beautifully Styled:** Styled with **Tailwind CSS** for a utility-first workflow.
* **Mesmerizing Animations:** Smooth, performant animations powered by **Framer Motion**.
* **Fully Responsive:** Looks great on all devices, from mobile phones to desktops.
* **Optimized for Performance:** Fast load times and a great user experience.
* **Easy to Customize:** Clean code and clear structure make customization simple.
* **Video Hero Background:** An engaging video background to immediately capture attention.

---

### 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

#### Prerequisites

You need to have [Node.js](https://nodejs.org/) (version 18.x or later) and npm installed on your computer.

#### Installation & Setup

1.  **Download and Unzip:** Download the project files and unzip them into a new folder.

2.  **Open in Terminal:** Navigate to the project's root directory in your terminal.
    ```bash
    cd path/to/your/project
    ```

3.  **Install Dependencies:** Run the following command to install all the necessary packages.
    ```bash
    npm install
    ```

4.  **Run the Development Server:**
    ```bash
    npm run dev
    ```

5.  **View in Browser:** Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

### 🎨 Customization Guide

Customizing this template is straightforward. The main content is located in `app/page.tsx`.

#### 1. Changing the Logo

* Replace the `logo.jpg` file in the `/public` folder with your own logo.
* Keep the filename the same or update the path in `app/page.tsx`.

#### 2. Updating Images

* **Birthday & Service Images:** All images are located in the `/public` folder. To change them, simply replace the files (`birthday1.jpg`, `birthday2.jpg`, etc.) with your own.
* For the other service images (Wedding, Engagement, etc.), find the `Services Section` in `app/page.tsx` and replace the placeholder `pexels.com` URLs with your own image URLs or place them in `/public` and reference them (e.g., `/wedding.jpeg`).

#### 3. Editing Text Content

All text can be edited directly within `app/page.tsx`:
* **Hero Section:** Look for the `Hero Section` comment. You can change the main heading (`h1`) and the paragraph (`p`) text there.
* **Stats Section:** Edit the numbers and descriptions in the `Stats Section`.
* **Services:** Update the titles for each service.
* **Testimonials:** Change the quote, author, and role in the `Testimonials Section`.
* **Contact Section:** Update the call-to-action text.

#### 4. Changing the Hero Video

* In the `Hero Section` of `app/page.tsx`, find the `<video>` tag.
* Change the `src` attribute inside the `<source>` tag to the URL of your desired MP4 video.
* It's recommended to also change the `poster` attribute on the `<video>` tag to a URL of a static image that will be shown while the video loads.

#### 5. Customizing Colors and Fonts (Advanced)

* **Colors:** You can define your own color palette in the `globals.css` file.
* **Fonts:** To change the font, you can import a new font in `app/layout.tsx` (e.g., from Google Fonts) and apply it in the `tailwind.config.ts` file.

---

### 🌐 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details on other hosting options.

---

### 💬 Support

If you have any questions or need help with customization, please feel free to reach out at `your-email@example.com`.
