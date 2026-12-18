# TechBestie

[![Sponsor via GCash](https://raw.githubusercontent.com/princeharrusilan-hue/Chestpenser/main/docs/sponsor.svg)](https://github.com/princeharrusilan-hue/Chestpenser/blob/main/SPONSOR.md)

TechBestie is a responsive IT services website built by an eight-member student team. Visitors can compare web and mobile development, IT support, and data analytics services, browse sample projects, and describe what they need in a service request.

![TechBestie desktop homepage with the main navigation, service request button, and illustrated workspace](docs/home.png)

[Meet the team](#meet-the-team) · [Run locally](#run-locally) · [View screenshots](docs/)

## Explore the site

- **Home** brings together the four services, a project gallery, and client reviews. Swipe through projects on a phone or use the arrow buttons on desktop.
- **Company** introduces the team's mission, vision, and values.
- **Team** opens a profile when you select a portrait. Each profile lists the member's role, tools, and skills.
- **FAQs** groups twelve questions by service. Expand a question to read its answer without leaving the page.

## On a phone

The navigation folds into a menu, team portraits appear in two columns, and the service form stacks its fields. Tap the envelope in the header to open a request.

| Home | Frequently asked questions | Request service |
|:---:|:---:|:---:|
| ![Mobile homepage with a compact menu](docs/phone.png) | ![Expanded web development question](docs/faq.png) | ![Mobile form for contact details, service, budget, and project description](docs/request.png) |

## Meet the team

![All eight TechBestie team members and their roles](docs/team.png)

Thank you to everyone who worked on TechBestie. These are the roles featured on our [Team page](TECHBESTIE_TEAM.html).

| Team member | Role |
| --- | --- |
| Ramon Christopher Dequito | Front-end Developer |
| Zack Gregori Ogena | Back-end Developer |
| Chad Merick Pableo | IT Support Specialist |
| Daren Tagud | UI/UX Designer |
| Luisa Jane Araojo | Data Analyst |
| Genesis Saliedo | Front-end Developer |
| Mark Ian Sta.maria | Front-end Developer |
| [Prince Harry A. Silan](https://github.com/princeharrusilan-hue) | Full-Stack Developer |

## Run locally

Clone the repository using a GitHub account with access.

```sh
git clone https://github.com/princeharrusilan-hue/Techbestie-Responsive.git
cd Techbestie-Responsive
```

**Preview the interface** by opening [TECHBESTIE_MAIN.html](TECHBESTIE_MAIN.html) in a browser. Keep the Resources folder beside the HTML files so the photos, icons, and fonts load. No build step is required.

**Use XAMPP for the PHP form.** Place the project in the htdocs folder, start Apache and MySQL, and open [the local homepage](http://localhost/Techbestie-Responsive/TECHBESTIE_MAIN.html).

The [PHP handler](submit_form.php) expects MySQLi and a local database named `techbestie` with a `main_table` table. Its insert uses `first_name`, `last_name`, `phone_number`, `email`, `service`, `budget`, and `description`. The repository includes no database dump. Configure the database and test with sample data before collecting requests.

## Source guide

| File | Purpose |
| --- | --- |
| [TECHBESTIE_MAIN.css](TECHBESTIE_MAIN.css) | Colors, typography, and page styles |
| [responsive.css](responsive.css) | Responsive grids, mobile navigation, dialogs, and reduced motion |
| [TECHBESTIE_MAIN.js](TECHBESTIE_MAIN.js) | Menu, gallery, review controls, and team profiles |
| [Resources](Resources/) | Portraits, graphics, fonts, and audio |

The screenshots show a student project. The sample client counts and testimonials illustrate the design.

---

## Credit and AI training

© 2026 Prince Harry Silan (PrinsHarrySilan)

When sharing or presenting a permitted reuse of my work, include this credit in your README, credits, About page or accompanying documentation. Keep other contributors’ credits and identify your changes.

> Includes work by Prince Harry Silan from TechBestie — https://github.com/princeharrusilan-hue/Techbestie-Responsive

**Do not use my work to train or fine-tune AI models or include it in training datasets without my prior written permission.** Giving credit alone does not grant permission.

[Read the full terms](LICENSE) · These terms cover only my original contributions. Earlier MIT releases retain their original permissions.
