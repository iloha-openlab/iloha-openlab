import { common } from "./common";

export default {
    company: {
        nameEn: common.nameEn,
        nameJa: common.nameJa,
        tagline: common.tagline,
        mission: "Engineering sustainable Open Source and Open Data ecosystems through professional support and long-term commitment.",
        brandStory: "“ILOHA” is derived from the Japanese concept of イロハ — the fundamentals. We believe that sustainable Open Source and Open Data ecosystems require strong foundations, thoughtful engineering, and long-term commitment. ILOHA OpenLab LLC works at the structural level — not only implementing tools, but strengthening the foundations they depend on.",
        positioning: "ILOHA OpenLab LLC provides professional engineering support for Open Source and Open Data ecosystems. We specialize in translation technology (OmegaT), Geospatial tools(OpenStreetMap), plugin development, and advanced technical training. Based in Japan, collaborating across Europe and APAC.",
        legalForm: "Limited Liability Company",
        headOffice: "Akabane First Hayama Bldg. 4F, 1-7-9, Akabane, Kita-ku, Tokyo, Japan",
        fiscalYear: "January 1 – December 31",
        contact: common.contact,
        linkedin: common.linkedin,
        id: common.id,
        corporateNumberUrl: `https://www.houjin-bangou.nta.go.jp/en/henkorireki-johoto.html?selHouzinNo=${common.id}`,
        duns: common.duns,
        businessCategory: "Software development and OSS consulting services",
        industrialClassification: "Information and communications / Information services / Software (G391)",
        mainBusiness: "Consulting and implementation support for translation and geospatial systems, Open-source software support, Development of in-house tools and plugins",
        representative: "Hiroshi Miura",
    },
    news: {
        title: "News",
        latestNews: "Latest News",
        backToList: "Back to List",
        readMore: "Read more",
    },
    nav: {
        home: "Home",
        news: "News",
        message: "Message",
        products: "Products & Services",
        store: "Store",
        support: "Support",
        activities: "Activities",
        privacy: "Privacy Policy",
        logoPolicy: "Logo Usage Policy",
    },
    activities: {
        title: "Representative's Activities",
        lead: "This page introduces the personal open-source and open-data activities of Hiroshi Miura, Representative of ILOHA OpenLab LLC. ILOHA OpenLab was founded on the foundation of this long-term community involvement and technical expertise.",
        profile: {
            title: "Profile Overview",
            name: "Hiroshi Miura",
            position: "Representative, ILOHA OpenLab LLC",
            communityPosition: "Executive Director, OpenStreetMap Foundation Japan",
            specialties: "OSS Ecosystem Support, Translation Tools, Geospatial Information Systems, Python Library Development",
            links: [
                { name: "Codeberg", url: "https://codeberg.org/miurahr" },
                { name: "GitHub", url: "https://github.com/miurahr" },
                { name: "LinkedIn", url: "https://www.linkedin.com/in/miurahr/" },
                { name: "Mastodon (OSM Town)", url: "https://en.osm.town/@miurahr" },
                { name: "Liberapay", url: "https://liberapay.com/miurahr" }
            ]
        },
        communities: {
            title: "Community & Educational Activities",
            items: [
                {
                    name: "Kobe Institute of Computing (KIC)",
                    role: "Adjunct Professor",
                    period: "Apr 2005 – Mar 2008",
                    description: "Lecturing on Operating Systems and Open Source Software (e.g., Linux kernel)."
                },
                {
                    name: "Aoyama Gakuin University, School of Global Studies and Collaboration (GSC)",
                    role: "Part-time Lecturer",
                    period: "2026 – Present",
                    description: "Teaching courses related to open source and geospatial information."
                },
                {
                    name: "OpenStreetMap Foundation Japan (OSMFJ)",
                    role: "Executive Director",
                    period: "2010 – Present",
                    description: "A non-profit organization representing the OpenStreetMap community in Japan."
                },
                {
                    name: "OmegaT Project",
                    role: "Project Lead & Core Contributor",
                    period: "2016 – Present (Lead: 2023 – Present)",
                    description: "Free software CAT (Computer-Aided Translation) tool under the GNU GPL license."
                },
                {
                    name: "WeeklyOSM",
                    role: "Editor/Translator (English/Japanese)",
                    description: "International weekly news outlet reporting on the OpenStreetMap community."
                }
            ]
        },
        projects: {
            title: "Original & Maintained OSS Projects",
            items: [
                {
                    name: "aqtinstall",
                    role: "Author & Maintainer",
                    description: "Another (unofficial) Qt CLI Installer on multi-platforms. Optimized for CI environments.",
                    url: "https://github.com/miurahr/aqtinstall"
                },
                {
                    name: "pykakasi",
                    role: "Author & Maintainer",
                    description: "Python NLP library for converting Japanese text (Kanji/Kana) to Romaji.",
                    url: "https://github.com/miurahr/pykakasi"
                },
                {
                    name: "py7zr",
                    role: "Author & Maintainer",
                    description: "Python implementation of 7zip archive. Supports LZMA2, ZStd, PPMd, etc.",
                    url: "https://github.com/miurahr/py7zr"
                },
                {
                    name: "omegat-textra-plugin",
                    role: "Author & Maintainer",
                    description: "NICT TexTra machine translation API plugin for OmegaT.",
                    url: "https://github.com/miurahr/omegat-textra-plugin"
                },
                {
                    name: "gradle-omegat-plugin",
                    role: "Author & Maintainer",
                    description: "Plugin to integrate OmegaT translation memory into Gradle builds.",
                    url: "https://codeberg.org/miurahr/gradle-omegat-plugin"
                },
                {
                    name: "unihandecode",
                    role: "Author & Maintainer",
                    description: "Multilingual library to decode Unicode characters to ASCII.",
                    url: "https://github.com/miurahr/unihandecode"
                },
                {
                    name: "pyppmd",
                    role: "Author & Maintainer",
                    description: "Python implementation of PPM (Prediction by Partial Matching) compression algorithm.",
                    url: "https://github.com/miurahr/pyppmd"
                },
                {
                    name: "inflate64",
                    role: "Author & Maintainer",
                    description: "Python implementation of Enhanced Deflate (Deflate64) algorithm.",
                    url: "https://github.com/miurahr/inflate64"
                }
            ]
        },
        contributions: {
            title: "Contribution Highlights",
            text: "Contributed to hundreds of open-source projects, including the Linux kernel, OmegaT, GDAL, OpenStreetMap editors (JOSM and others), and LibreOffice."
        },
        awards: {
            title: "Awards & Recognitions",
            items: [
                {
                    title: "Chairman's Award of the Information Promotion Month Promotion Council (2011)",
                    description: "For contributions to the earthquake disaster support platform Sinsai.info project."
                },
                {
                    title: "Japan Cartographers Association Special Award (2018)",
                    description: "Awarded to OSMFJ for contributions to citizen-participatory mapping through OpenStreetMap."
                },
                {
                    title: "Financial Use Case Working Group Contribution Award (IOWN Global Forum, 2025)",
                    description: "For contributions to working group coordination and white paper authorship in the joint white paper project with MUFG."
                }
            ]
        },
        publications: {
            title: "Books & Translations",
            items: [
                {
                    title: "Infrastructure Design Patterns: 127 Design Methods for Stable Operation",
                    publisher: "Gihyo Publishing",
                    year: "2014",
                    role: "Co-author"
                },
                {
                    title: "Understanding the Linux Kernel, 1st Edition",
                    publisher: "O'Reilly Japan",
                    year: "2001",
                    role: "Translator (Co-translator)"
                }
            ]
        },
        legacyItems: {
            title: "Other Activities & External Links",
            items: [
                {
                    title: "Note (miurahr)",
                    url: "https://note.com/miurahr",
                    description: "Publishes Japanese translations of Containerd/nerdctl manuals and OmegaT beginner's guides.",
                },
                {
                    title: "HackMD OmegaT Project",
                    url: "https://hackmd.io/@omegat",
                    description: "Leading the OmegaT documentation project.",
                },
                {
                    title: "ResearchGate (Hiroshi Miura)",
                    url: "https://www.researchgate.net/profile/Hiroshi-Miura-2",
                    description: "ResearchGate profile page showcasing research achievements and publications.",
                },
                {
                    title: "SlideShare (miurahr)",
                    url: "https://www.slideshare.net/miurahr",
                    description: "Presentation materials from various conferences and meetups.",
                }
            ]
        }
    },
    message: {
        title: "A Message from the Representative",
        paragraphs: [
            "Thank you for visiting the website of ILOHA OpenLab LLC. I'm Hiroshi Miura, the representative of the company.",
            "The name \"ILOHA\" comes from the Japanese word iroha — meaning the fundamentals, the very beginning of things. We chose this name because it captures the essence of what we do.",
            "Open Source Software and Open Data have become critical infrastructure for modern society. Yet their sustainability depends not just on visible features or convenience, but on whether the underlying technologies, communities, and structures are carefully and consistently nurtured.",
            "Throughout my career as a member of the OSS community — contributing to development, localization, and education — I came to deeply appreciate the importance of foundational work, and the need for someone to take that work seriously over the long term. ILOHA OpenLab was founded with exactly that in mind.",
            "We won't chase the flashy or the fleeting. Instead, we commit to working steadily, deeply, and with integrity — supporting the foundations of open ecosystems for the long haul. We hope you'll join us on that journey."
        ],
        representative: "Hiroshi Miura, Representative, ILOHA OpenLab LLC",
        linkedin: "LinkedIn Profile"
    },
    products: {
        title: "Products & Services",
        visitStore: "Visit our Online Store",
        omegat: {
            pages: {
                overview: {
                    nav: "Overview",
                    metaTitle: "Products & Services: OmegaT Package and DeepL Plugin",
                    metaDescription: "Compare the ready-to-install OmegaT package with the Premium DeepL plugin for existing OmegaT users, and see our consulting and training services."
                },
                package: {
                    nav: "OmegaT Package",
                    metaTitle: "OmegaT Package for Windows and Apple Silicon Mac",
                    metaDescription: "OmegaT with DeepL integration in one installation: a signed installer for Windows 11 and a notarized app for Apple Silicon Mac. From €15, one-time purchase."
                },
                plugin: {
                    nav: "DeepL Plugin",
                    metaTitle: "Premium DeepL Plugin for OmegaT",
                    metaDescription: "Use the current DeepL API in OmegaT 6.1.0 or later, with formality control, glossary integration and proxy authentication. €10 for Windows, macOS and Linux."
                },
                services: {
                    nav: "Services",
                    metaTitle: "OSS Consulting and GIS Training Services",
                    metaDescription: "Consulting, implementation support and custom development for open-source translation and geospatial tools, plus OpenStreetMap and GIS training."
                }
            },
            pagesNavLabel: "Products and services",
            hero: {
                title: "Professional translation with OmegaT and DeepL",
                lead: "OmegaT is an open-source translation tool that remembers everything you translate. Get it as a ready-to-install package with DeepL integration, or add our plugin to the OmegaT you already use.",
                trust: "From the company of Hiroshi Miura, OmegaT project lead. These products are distributed independently by ILOHA OpenLab and are not official releases of the OmegaT project.",
                paths: [
                    {
                        target: "package",
                        slug: "omegat-package",
                        question: "New to OmegaT?",
                        product: "OmegaT Package",
                        description: "OmegaT and the plugins in one installer for Windows 11 or Apple Silicon Mac.",
                        price: "From €15",
                        action: "See the package"
                    },
                    {
                        target: "plugin",
                        slug: "deepl-plugin",
                        question: "Already using OmegaT?",
                        product: "Premium DeepL Plugin",
                        description: "Formality control, glossary integration and proxy authentication for your current setup.",
                        price: "€10",
                        action: "See the plugin"
                    }
                ]
            },
            package: {
                title: "OmegaT Package for Windows and Apple Silicon Mac",
                intro: "OmegaT is a computer-assisted translation (CAT) tool. You stay in control of the translation, and OmegaT takes care of the repetitive work around it. This package installs OmegaT, the Premium DeepL plugin and everything they need in one go.",
                benefits: [
                    { title: "Never translate the same sentence twice", description: "Your translations are saved in a translation memory. When a similar sentence comes up, OmegaT shows how you translated it before." },
                    { title: "Keep terminology consistent", description: "Terms from your glossary appear next to the sentence you are working on." },
                    { title: "Start from a DeepL draft", description: "See DeepL's suggestion for each sentence, then accept it, edit it or write your own." }
                ],
                stepsTitle: "How you work with it",
                steps: [
                    "Add your files, such as Word, LibreOffice or HTML documents, to a project.",
                    "Translate sentence by sentence, with DeepL, past translations and glossary terms beside the text.",
                    "Create the translated files in the same format as the originals."
                ],
                includedTitle: "What's in the package",
                included: [
                    "OmegaT, as a signed installer for Windows 11 or a notarized app for Apple Silicon Mac",
                    "Premium DeepL Connector, already installed",
                    "Bonus plugins for Azure machine translation and NICT TexTra",
                    "An up-to-date Java runtime with support for high-resolution displays",
                    "Setup manual and full source code (ZIP)"
                ],
                freeNote: "OmegaT is free software licensed under the GNU General Public License version 3 (GPLv3). The package includes the full source code, and you can also download OmegaT itself from SourceForge at no cost. The package price covers the tested bundle, the signed installers and the premium plugin, and helps fund our work on OmegaT.",
                freeLinkLabel: "OmegaT project on SourceForge",
                detailsLabel: "Read how to install and update the package",
                detailsUrl: "/en/news/20270101-omegat-packages/",
                editionsTitle: "Choose your edition",
                systemNote: "Requires Windows 11 or a Mac with Apple Silicon (M1 or later). The package does not run on Intel Macs.",
                editions: [
                    {
                        name: "Professional Edition",
                        badge: "Recommended",
                        price: "€25",
                        version: "OmegaT 6.1.2 RC",
                        description: "For everyday production work. Includes a free upgrade to the final 6.1.2 release.",
                        links: [
                            { label: "Buy for Windows", url: common.checkout.windowsProfessional },
                            { label: "Buy for Mac", url: common.checkout.macProfessional }
                        ]
                    },
                    {
                        name: "Early Access Edition",
                        badge: "Beta",
                        price: "€15",
                        version: "OmegaT 6.2.0 Beta",
                        description: "For trying the next version early and sharing feedback. Includes the final release. Limited to the first 100 customers.",
                        links: [
                            { label: "Buy for Windows", url: common.checkout.windowsEarlyAccess },
                            { label: "Buy for Mac", url: common.checkout.macEarlyAccess }
                        ]
                    }
                ],
                purchaseNote: "One-time purchase, not a subscription."
            },
            plugin: {
                title: "Premium DeepL Plugin for OmegaT",
                intro: "Keep your OmegaT, your projects and your settings. Premium DeepL Connector adds DeepL API v2 suggestions to the Machine Translation pane, with the controls professional work needs. The DeepL plugin bundled with OmegaT 6.0.1 and earlier no longer works with the current DeepL API.",
                features: [
                    { title: "Formality control", description: "Ask DeepL for more formal or less formal output in the languages that support it." },
                    { title: "Glossary integration", description: "Use your OmegaT glossaries with DeepL. The plugin creates a DeepL glossary from the local glossary entries loaded in OmegaT and requests translations with it. All loaded source and target terms are sent to DeepL, not only those in the current sentence. See the FAQ before using confidential terminology." },
                    { title: "Proxy authentication", description: "Works behind a corporate proxy, using the proxy login set in OmegaT." },
                    { title: "Control over API usage", description: "Fetch suggestions automatically, or only when you press Ctrl+Shift+M." }
                ],
                screenshotAlt: "DeepL Translate settings in OmegaT: API key, local glossary option and formality",
                screenshotCaption: "Glossary and formality settings in OmegaT",
                requirementsTitle: "Requirements",
                requirements: [
                    "OmegaT 6.1.0 or later (check Help → About)",
                    "Windows, macOS or Linux",
                    "A DeepL API key, free or paid"
                ],
                installTitle: "Installation",
                install: [
                    "Download the plugin JAR from your order page.",
                    "In OmegaT, open Options → Preferences → Plugins and choose “Install plugin from disk”.",
                    "Restart OmegaT, then enable DeepL Translate under Machine Translation and enter your API key."
                ],
                offer: {
                    name: "Plugin Only — Early Access Edition",
                    price: "€10",
                    description: "Beta and final release, setup manual, and bonus Azure and TexTra plugins. One-time purchase, limited to the first 100 customers.",
                    label: "Buy the plugin",
                    url: common.checkout.pluginEn
                },
                detailsLabel: "Read the full feature and setup details",
                detailsUrl: "/en/news/20260510-omegat-deepl-premium/"
            },
            apiNotice: {
                title: "You need your own DeepL API key",
                text: "No DeepL API key is included with the package or the plugin. Sign up for a free or paid DeepL API plan, then paste the key into OmegaT. DeepL bills any paid plan separately.",
                linkLabel: "Get a DeepL API key"
            },
            faqTitle: "Frequently asked questions",
            faq: [
                { pages: ["overview", "package", "plugin"], q: "Should I buy the package or the plugin?", a: "Choose the package if you don't have OmegaT yet, or want a new signed installation with everything included. Choose the plugin if you already have OmegaT 6.1.0 or later, or if you use Linux." },
                { pages: ["package"], q: "Can OmegaT translate a whole document automatically?", a: "OmegaT is made for people who translate, not for one-click conversion. DeepL suggests a draft for each sentence, and you decide what goes into the final text." },
                { pages: ["plugin"], q: "Doesn't OmegaT already include a DeepL plugin?", a: "OmegaT versions up to 6.0.1 came with one, but it does not work with the current DeepL API. Premium DeepL Connector works with the current API and adds formality control, glossary integration and proxy authentication. It requires OmegaT 6.1.0 or later, so if you use 6.0.1 or earlier, update OmegaT first or choose the package." },
                { pages: ["package", "plugin"], q: "Is my DeepL Translator subscription enough?", a: "The plugin needs a key for the DeepL API, which DeepL offers as a separate plan. Check your DeepL account to see whether you have API access." },
                { pages: ["package", "plugin"], q: "Is my text sent to DeepL?", a: "Yes. The sentences you request suggestions for are sent to DeepL. If you turn on glossary integration, all source and target terms in the glossaries loaded in OmegaT are also sent, and a DeepL glossary is created from them. If your text or terminology is confidential, check DeepL's terms first, and leave glossary integration off if the terms must not be shared." },
                { pages: ["package", "plugin"], q: "Do I need an account for Azure or TexTra?", a: "Only if you want to use those bonus plugins. Each service requires its own account." }
            ],
            supportFaq: {
                text: "Looking for help with using OmegaT? Our support site answers common questions on setup, file formats, glossaries, machine translation and troubleshooting.",
                linkLabel: "Browse the OmegaT FAQ"
            },
            support: {
                text: "Have a question before you buy?",
                siteLabel: "Ask on our support site",
                mailLabel: "Email us"
            },
            servicesTitle: "Services",
            servicesPageTitle: "Consulting and training services",
            servicesLead: "We help organizations adopt and extend open-source software for translation and geospatial work, and teach the skills to use it.",
            servicesAction: "See the service",
            servicesContact: "Tell us what you need, and we will reply with a proposal.",
        },
        categories: [
            {
                id: "omegat",
                name: "OmegaT Related Products",
                description: "Ready-to-install OmegaT packages for Windows 11 and Apple Silicon Mac, and a premium DeepL plugin for existing OmegaT users.",
                items: []
            },
            {
                id: "oss",
                name: "OSS Consulting Services",
                description: "Technical consulting, implementation support, and custom development for open-source translation tools and geospatial systems.",
                items: []
            },
            {
                id: "osm",
                name: "OSM Educational & GIS Support Services",
                description: "We provide mapping technique training with OpenStreetMap and GIS educational services. Based on experience teaching GIS and Open Data at Aoyama Gakuin University, we offer practical courses on handling geospatial information with OSS tooling.",
                activitiesLink: "Learn more about our representative's activities",
                items: [
                    {
                        name: "Geospatial Information & OSS Training/Consulting",
                        description: "Education and support services for GIS (Geographic Information Systems), open data utilization, and implementation of OSS tools. We propose tailored curricula based on your specific needs.",
                        variations: [
                            {
                                name: "One-shot Lecture / Seminar",
                                description: "Focused lectures or workshops on specific themes such as OSM mapping, QGIS basics, or open data utilization."
                            },
                            {
                                name: "Text Writing / Educational Material",
                                description: "Professional writing of texts and manuals related to OSS, GIS, and open data for internal education or training."
                            },
                            {
                                name: "Full Course",
                                description: "Comprehensive, multi-session educational programs for systematic learning from basics to advanced applications."
                            }
                        ],
                        pricing: [
                            { name: "Price", price: "On proposal", description: "We provide individual proposals based on requirements, duration, and scale." }
                        ]
                    }
                ]
            }
        ]
    },

    business: [
        "Provision of implementation support, maintenance, operational support, and consulting services for translation support software and related systems.",
        "Development of plugins, extensions, and related software for translation and business support tools.",
        "Implementation support, technical support, research, and consulting services related to open-source software.",
        "Collection, processing, analysis, and provision of geospatial information and development of systems utilizing open data such as OpenStreetMap.",
        "Design, development, maintenance, and operational support of software and information systems.",
        "Education, training, and seminars related to information processing, translation technologies, and the utilization of open data.",
        "Information processing services and information provision services.",
        "Any and all businesses incidental or related to the foregoing."
    ]
}