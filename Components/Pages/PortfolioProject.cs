namespace NeruNook.Components.Pages;

public record Presentation(string Label, string Title, string Description, string Cta, string Frame, string Caption);
public record PagePreview(string Image, string Description);

public record PortfolioProject(string Id, string Name, string Category, string? Url = null,
    string? Desktop = null, string? Mobile = null, PagePreview[]? Pages = null, Presentation[]? Slides = null)
{
    public static readonly PortfolioProject[] All =
    [
        new("nexnovaco", "NexNovaCo", "Technology Website", "https://nexnovaco.online-pro.org/",
            "/assets/nexnovaco/Screenshot%202026-10-02%20183632.png", "/assets/nexnovaco/mobilr.png",
            [
                new("/assets/nexnovaco/full%20page.png", "Top of the complete NexNovaCo website"),
                new("/assets/nexnovaco/full%20page.png", "Middle of the complete NexNovaCo website"),
                new("/assets/nexnovaco/full%20page.png", "Bottom of the complete NexNovaCo website")
            ],
            [
                new("Technology Website", "NexNovaCo",
                    "A modern digital experience for a growing technology brand, designed to present services clearly and communicate innovation with confidence.",
                    "View Project", "NexNovaCo / Homepage",
                    "NexNovaCo desktop homepage overview"),
                new("NexNovaCo / Full Experience", "A Complete Digital Presence",
                    "From service storytelling to project highlights, team presentation and brand communication, NexNovaCo was designed as a complete multi-section website experience.",
                    "Explore the Experience", "NexNovaCo / Full Website",
                    "Three views from the complete NexNovaCo website experience"),
                new("NexNovaCo / Responsive", "Responsive by Design",
                    "Built to remain clear, fast and visually consistent across mobile and desktop, ensuring a strong experience on every screen size.",
                    "See Mobile View", "NexNovaCo / Mobile",
                    "NexNovaCo mobile homepage presentation")
            ]),
        new("clinic", "Dr. Emily Parker", "Physiotherapy Website — Fictional Demo Concept", "https://clinic.online-pro.org/",
            "/assets/clinic/clinic-home-desktop.png", "/assets/clinic/clinic-home-mobile.png",
            [
                new("/assets/clinic/about-page.png", "Full About page from the Dr. Emily Parker fictional physiotherapy demo"),
                new("/assets/clinic/Services-page.png", "Full Services page from the Dr. Emily Parker fictional physiotherapy demo"),
                new("/assets/clinic/Videos-page.png", "Full Educational Videos page from the Dr. Emily Parker fictional physiotherapy demo")
            ],
            [
                new("Physiotherapy Website — Fictional Demo Concept", "Dr. Emily Parker",
                    "A modern, calming physiotherapy website concept featuring custom curved layouts, responsive design, service discovery, and an educational video experience.",
                    "View Demo", "Dr. Emily Parker / Overview",
                    "Fictional physiotherapy website demo — desktop homepage overview"),
                new("Dr. Emily Parker / Experience · Fictional Demo", "A Calm, Guided Experience",
                    "About storytelling, clear service discovery and educational video content shape a complete, reassuring journey for prospective patients.",
                    "Explore the Demo", "Dr. Emily Parker / About, Services & Videos",
                    "About, service discovery and educational video views from the fictional demo"),
                new("Dr. Emily Parker / Responsive · Fictional Demo", "Responsive by Design",
                    "Desktop and mobile layouts preserve the curved visual language, readable content and calm experience across screen sizes.",
                    "See Responsive Demo", "Dr. Emily Parker / Desktop & Mobile",
                    "Fictional physiotherapy demo shown across desktop and mobile")
            ]),
        new("welding", "NeruNook Industrial", "Welding & Metal Fabrication — Demo Concept",
            "https://usefi-ma.github.io/industrial-theme/",
            "/assets/industrial/desktop.png", "/assets/industrial/mobile.png",
            [
                new("/assets/industrial/full-page.jpeg", "NeruNook Industrial homepage and workshop introduction"),
                new("/assets/industrial/full-page.jpeg", "Welding services and industries served"),
                new("/assets/industrial/full-page.jpeg", "Sample fabrication projects and testimonials")
            ],
            [
                new("Welding & Metal Fabrication — Demo Concept", "NeruNook Industrial",
                    "A website concept for a welding and fabrication business. Curved layouts and workshop photography guide visitors from industrial services to a quote request.",
                    "View Demo", "NeruNook Industrial / Overview",
                    "NeruNook Industrial demo — desktop homepage"),
                new("NeruNook Industrial / Experience", "Services in Context",
                    "Visitors can explore six fabrication services, see how they apply across industries and browse sample projects ranging from steel frames to process piping.",
                    "Explore the Demo", "NeruNook Industrial / Full Website",
                    "Services, industries and sample fabrication projects"),
                new("NeruNook Industrial / Responsive", "Responsive by Design",
                    "On smaller screens, the welding photograph sits above the headline. Stacked buttons keep services and quote requests within easy reach.",
                    "See Mobile View", "NeruNook Industrial / Desktop & Mobile",
                    "NeruNook Industrial demo — mobile homepage")
            ]),
        new("pirayande", "Reliable Aesthetics Clinic", "Aesthetics Clinic Website",
            "https://aesthetics.online-pro.org/",
            "/assets/aesthetics/desktop.jpg", "/assets/aesthetics/mobile.jpg",
            [
                new("/assets/aesthetics/about.jpg", "Clinic introduction and treatment room"),
                new("/assets/aesthetics/treatments.jpg", "Illustrated treatment guide"),
                new("/assets/aesthetics/contact.jpg", "Consultation enquiry form and clinic location")
            ],
            [
                new("Aesthetics Clinic Website", "Reliable Aesthetics Clinic",
                    "A navy and gold website for a Kingswinford clinic. Curved image frames and clear treatment guides help visitors explore their options and book a consultation.",
                    "View Project", "Reliable Aesthetics / Overview",
                    "Reliable Aesthetics Clinic — desktop homepage"),
                new("Reliable Aesthetics / Experience", "A First Visit Online",
                    "Visitors can see the treatment room, browse illustrated service descriptions and ask the clinic a question before their first appointment.",
                    "Explore the Website", "Reliable Aesthetics / About, Treatments & Contact",
                    "Clinic introduction, treatments and contact"),
                new("Reliable Aesthetics / Mobile", "Responsive by Design",
                    "On mobile, a compact menu makes room for the clinic photography. A gold button takes visitors straight to the treatment guide.",
                    "See Mobile View", "Reliable Aesthetics / Desktop & Mobile",
                    "Reliable Aesthetics Clinic — mobile homepage")
            ])
    ];
}
