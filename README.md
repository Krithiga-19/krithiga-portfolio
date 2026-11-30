# KRITHIGA B — Portfolio (2026)

A refreshed version of the supplied multi-page portfolio, keeping its dark navy / royal blue visual identity, centered hero layout, and simple navigation.

## Pages
- `home.html` — hero, introduction, selected work
- `about.html` — profile, education, internships
- `skill.html` — skill categories
- `services.html` — service areas
- `portfolio.html` — projects and status notes
- `demo.html` — interactive Smart Job Portal front-end sample
- `contact.html` — contact details and mailto contact form

## Run on Windows
1. Extract the ZIP.
2. Open the `portfolio` folder in VS Code.
3. Install the VS Code extension **Live Server** (or use any local static web server).
4. Right-click `home.html` and choose **Open with Live Server**.
5. Navigate using the top menu.

You can also open `home.html` directly in a browser, but a local server is recommended for consistent asset handling.

## Personal assets to add
The uploaded ZIP did not contain the profile photograph or the resume PDF. Add:
- `assets/profile.jpg` — your own photo (then replace the initials placeholder in `home.html` with an `<img>` element).
- `assets/Krithiga_B_Resume.pdf` — your latest resume exported as PDF. The resume download links are revealed when this file is available over the local server.

No fake profile image, resume, API, job listing, or live backend has been added.

## Contact form
The form validates required fields and opens the visitor's default email application with the details addressed to `krithigab2004@gmail.com`. It does not store or send messages through a server.

## Project demo
`demo.html` is a front-end-only walkthrough with explicitly labelled fictional sample data. It is not connected to a production Flask/MySQL backend, live job listings, or a resume parser.

## Notes
- The portfolio uses plain HTML, CSS, and JavaScript; no build step or package installation is required.
- Google Fonts are loaded from the web; system sans-serif fallbacks are included.
- Replace or update personal details and project status as your work evolves.


## Contact form email delivery

The contact form is configured to submit visitor messages to `krithigab2004@gmail.com` using FormSubmit (`https://formsubmit.co`). On the first real submission, FormSubmit sends an activation/confirmation email to that inbox. Open that email and confirm the address once. After activation, subsequent form submissions are delivered to the inbox. The form requires an internet connection.

This is a third-party email delivery service; visitor name, email address, and message are transmitted to FormSubmit to deliver the enquiry. The form does not send email from the visitor's own email account.
