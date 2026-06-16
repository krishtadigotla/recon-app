# RECON Pre-Deployment QA Checklist

Use this checklist before sharing or deploying the public version.

## 1. Local build checks

Run these commands from the project root:

```bash
npm install
npm run build
npm run dev
```

The build should complete without errors, and the Vite local URL should open the app.

## 2. Navigation checks

Open each navbar page and confirm it loads without blank screens or console errors:

- Home
- Opportunities
- About
- FAQ
- Contact
- Sign In / Profile button
- Dashboard as Student
- Dashboard as Professor

## 3. Home page checks

- Explore Opportunities button opens the Opportunities page.
- Partner With RECON opens the professor/contact flow or a relevant section.
- View All opens the full opportunities page.
- Scroll-to-top button returns to the top.

## 4. Opportunities page checks

- Search by title, professor, or field.
- Filter by field.
- Filter by school.
- Filter by modality.
- Open an opportunity card.
- Submit an application form.
- Confirm the submitted state appears.

## 5. Authentication/demo role checks

- Sign in as Student.
- Student Dashboard appears.
- Sign out or switch role.
- Sign in as Professor.
- Professor Dashboard appears.
- Dashboard link should route to the correct dashboard based on current role.

## 6. Professor Dashboard checks

- Search applicants.
- Filter applicants by status.
- Change applicant status with dropdown.
- Confirmation modal appears.
- Email preview shows correct applicant name, email, status, and message.
- Cancel button closes modal without changing status.
- Update Status & Send updates the status.
- Toast/confirmation appears.
- Notification History adds a new record.
- Open Gmail Draft opens Gmail compose in a new browser tab.
- Mail App opens the system mail client if one is configured.
- Export CSV downloads a CSV file.
- Reset Demo restores original mock data.

## 7. Student Dashboard checks

- Recent Status Notifications updates after professor status changes.
- New Updates count matches recent notifications.
- Open Gmail Draft opens Gmail compose in a new browser tab.
- Mail App opens the system mail client if configured.
- Refresh Updates reloads notification data from localStorage.
- Browse Roles opens Opportunities.

## 8. Contact page checks

- Fill name, email, role, subject, and message.
- Send Message shows the expected confirmation or behavior.
- Empty/invalid fields should not create broken UI.

## 9. Browser/device checks

Test at minimum:

- Chrome desktop
- Safari desktop
- Mobile-width browser using responsive mode

## 10. Production-readiness notes

The current app is a frontend prototype. Before a real-world public launch, replace localStorage/mock data with:

- Real database for users, labs, opportunities, applications, and notifications
- Real authentication
- Backend email service for automated emails
- Server-side authorization so students/professors only access the right data
- Admin import workflow for adding professors and labs
